if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      console.log(position.coords.latitude);
      console.log(position.coords.longitude);
    },
    () => {
      alert('Não foi possível obter a localização');
    }
  );
} else {
  alert('Geolocalização não suportada');
}
