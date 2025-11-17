#define BLYNK_TEMPLATE_ID "TMPL2gT6lMe2B"
#define BLYNK_TEMPLATE_NAME "proyecto"
#define BLYNK_AUTH_TOKEN "XrOxBtUFmrtNIxL_-WWD-eBmWD2gRAzq"

#define BLYNK_PRINT Serial
#include <WiFi.h>
#include <BlynkSimpleEsp32.h>
#include <SPI.h>
#include <MFRC522.h>
#include "DHT.h"

// ==================== PINES SALA ====================
#define LED_SALA 26
#define COOLER_SALA 4
#define PIR_SALA 32
#define SS_SALA 5
#define RST_SALA 21
#define DHT_SALA_PIN 33
#define DHT_SALA_TYPE DHT11

// ==================== PINES CONSULTORIO ====================
#define PIR_CONSULTORIO 34
#define COOLER_CONSULTORIO 2

// ==================== RFID SALA ====================
MFRC522 rfid(SS_SALA, RST_SALA);
byte tarjetaAutorizada[4] = {0x23, 0x9A, 0xAB, 0xFD};

// ==================== DHT SALA ====================
DHT dht(DHT_SALA_PIN, DHT_SALA_TYPE);

// ==================== WIFI / BLYNK ====================
char auth[] = BLYNK_AUTH_TOKEN;
char ssid[] = "Ing. Chocoelectrica 2.4G";
char pass[] = "alagrandelepusegordA";

// ==================== ESTADOS ====================
bool salaActivada = false;
bool coolerSalaEncendido = false;

bool coolerConsultorioEncendido = false;

// ==================== UMBRAL ====================
float tempUmbral = 28.0; // °C

// ==================== BLYNK BOTON SALA ====================
BLYNK_WRITE(V5) {
  salaActivada = param.asInt() == 1;
  digitalWrite(LED_SALA, salaActivada ? HIGH : LOW);

  Serial.println(salaActivada ? "Sala ACTIVADA desde Blynk" : "Sala DESACTIVADA desde Blynk");

  if (!salaActivada) {
    digitalWrite(COOLER_SALA, LOW);
    coolerSalaEncendido = false;
    Blynk.virtualWrite(V3, 0);
  }
}

void setup() {
  Serial.begin(115200);

  // --- Pines Sala ---
  pinMode(LED_SALA, OUTPUT);
  pinMode(COOLER_SALA, OUTPUT);
  pinMode(PIR_SALA, INPUT);
  digitalWrite(LED_SALA, LOW);
  digitalWrite(COOLER_SALA, LOW);

  // --- Pines Consultorio ---
  pinMode(PIR_CONSULTORIO, INPUT);
  pinMode(COOLER_CONSULTORIO, OUTPUT);
  digitalWrite(COOLER_CONSULTORIO, LOW);

  // --- SPI y RFID Sala ---
  SPI.begin(18, 19, 23, 5);
  rfid.PCD_Init();

  // --- DHT Sala ---
  dht.begin();

  // --- Blynk ---
  Blynk.begin(auth, ssid, pass);

  Serial.println("Sistema listo. Pase la tarjeta de sala o use Blynk.");
}

void loop() {
  Blynk.run();

  // ==================== RFID SALA ====================
  if (rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()) {
    bool autorizada = true;
    for (byte i = 0; i < 4; i++) {
      if (rfid.uid.uidByte[i] != tarjetaAutorizada[i]) {
        autorizada = false;
        break;
      }
    }

    if (autorizada) {
      salaActivada = !salaActivada;
      digitalWrite(LED_SALA, salaActivada ? HIGH : LOW);
      Blynk.virtualWrite(V0, salaActivada ? 1 : 0);
      Serial.println(salaActivada ? "Sala ACTIVADA (RFID)" : "Sala DESACTIVADA (RFID)");

      if (!salaActivada) {
        digitalWrite(COOLER_SALA, LOW);
        coolerSalaEncendido = false;
        Blynk.virtualWrite(V3, 0);
      }
    } else {
      Serial.println("Tarjeta NO autorizada para sala!");
    }
    rfid.PICC_HaltA();
    delay(300);
  }

  // ==================== LECTURA SALA ====================
  if (salaActivada) {
    float tempSala = dht.readTemperature();
    float humSala = dht.readHumidity();
    int pirSalaEstado = digitalRead(PIR_SALA);

    Serial.print("Sala - Temp: "); Serial.print(!isnan(tempSala) ? String(tempSala) + "°C" : "ERROR");
    Serial.print(" | Hum: "); Serial.print(!isnan(humSala) ? String(humSala) + "%" : "ERROR");
    Serial.print(" | PIR: "); Serial.print(pirSalaEstado ? "Movimiento" : "Sin movimiento");
    Serial.print(" | Cooler: "); Serial.println(coolerSalaEncendido ? "ON" : "OFF");

    if (!isnan(tempSala)) Blynk.virtualWrite(V1, tempSala);
    if (!isnan(humSala))  Blynk.virtualWrite(V2, humSala);
    Blynk.virtualWrite(V7, pirSalaEstado);
    Blynk.virtualWrite(V3, coolerSalaEncendido ? 1 : 0);

    if (!isnan(tempSala)) {
      if (tempSala >= tempUmbral) {
        digitalWrite(COOLER_SALA, HIGH);
        coolerSalaEncendido = true;
      } else {
        digitalWrite(COOLER_SALA, LOW);
        coolerSalaEncendido = false;
      }
    }
    delay(2000);
  }

  // ==================== LECTURA CONSULTORIO ====================
  int pirConsultorioEstado = digitalRead(PIR_CONSULTORIO);
  if (pirConsultorioEstado) {
    digitalWrite(COOLER_CONSULTORIO, HIGH);
    coolerConsultorioEncendido = true;
  } else {
    digitalWrite(COOLER_CONSULTORIO, LOW);
    coolerConsultorioEncendido = false;
  }

  // --- Enviar a Blynk consultorio ---
  Blynk.virtualWrite(V6, pirConsultorioEstado);
  Blynk.virtualWrite(V4, coolerConsultorioEncendido ? 1 : 0);
}