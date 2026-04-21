int trigPin = 14;
int echoPin = 27;

void setup() {
  Serial.begin(115200);

  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {

  // 🔊 ส่งคลื่น ultrasonic
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  // 📡 อ่าน echo
  long duration = pulseIn(echoPin, HIGH, 30000);
  int distance = duration * 0.034 / 2;

  int signal = 0;

  // 🔥 เงื่อนไขระดับที่คุณกำหนด
  if (distance >= 1 && distance <= 5) {
    signal = 500;   // ใกล้มาก
  }
  else if (distance >= 6 && distance <= 12) {
    signal = 300;   // ระยะกลาง
  }
  else if (distance >= 13 && distance <= 15) {
    signal = 0;     // ไกล
  }
  else {
    signal = 0;     // ไม่มีวัตถุ / หลุดช่วง
  }

  // 📊 แสดงเฉพาะค่าเดียว
  Serial.println(signal);

  delay(200);
}
