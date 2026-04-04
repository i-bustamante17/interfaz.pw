// ─────────────────────────────────────────────────────────────────
// PASO 1: Conectarse a la Jetson a través de rosbridge
// ─────────────────────────────────────────────────────────────────

var ros = new ROSLIB.Ros({
  url: 'ws://192.168.1.100:9090'   // <-- cambiar esta IP
});

ros.on('connection', function() {
  console.log('Conectado a la Jetson');
  var spanConexion = document.getElementById('estado-conexion');
  spanConexion.textContent = 'Conectado ✅';
  spanConexion.classList.add('conectado');
});

ros.on('error', function(error) {
  console.log('Error de conexión:', error);
  var spanConexion = document.getElementById('estado-conexion');
  spanConexion.textContent = 'Error de conexión ❌';
});

ros.on('close', function() {
  var spanConexion = document.getElementById('estado-conexion');
  spanConexion.textContent = 'Desconectado ❌';
  spanConexion.classList.remove('conectado');
});


// ─────────────────────────────────────────────────────────────────
// PASO 2: Suscribirse al topic del sensor (Lazo A — Entrada)
// ─────────────────────────────────────────────────────────────────

var topicSensor = new ROSLIB.Topic({
  ros: ros,
  name: '/sensor_status',
  messageType: 'std_msgs/Bool'
});

topicSensor.subscribe(function(mensaje) {
  var spanSensor = document.getElementById('estado-sensor');

  if (mensaje.data === true) {
    spanSensor.textContent = 'ACTIVO 🟢';
    spanSensor.className = 'activo';
  } else {
    spanSensor.textContent = 'INACTIVO 🔴';
    spanSensor.className = 'inactivo';
  }
});


// ─────────────────────────────────────────────────────────────────
// PASO 3: Crear el topic del LED para publicar mensajes (Lazo B — Salida)
// ─────────────────────────────────────────────────────────────────

var topicLED = new ROSLIB.Topic({
  ros: ros,
  name: '/activate_led',
  messageType: 'std_msgs/Bool'
});

document.getElementById('btn-encender').onclick = function() {
  var mensaje = new ROSLIB.Message({ data: true });
  topicLED.publish(mensaje);
  console.log('Enviado: encender LED');
};

document.getElementById('btn-apagar').onclick = function() {
  var mensaje = new ROSLIB.Message({ data: false });
  topicLED.publish(mensaje);
  console.log('Enviado: apagar LED');
};