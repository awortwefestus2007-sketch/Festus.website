function bookRide() {

  const pickup = document.getElementById('pickup').value;
  const destination = document.getElementById('destination').value;
  const rideType = document.getElementById('rideType').value;
  const paymentMethod = document.getElementById('paymentMethod').value;

  const result = document.getElementById('result');

  if (pickup === '' || destination === '') {
    result.innerHTML = '⚠ Please enter pickup and destination.';
    result.style.color = 'red';
    return;
  }

  let fare = 0;
  let eta = Math.floor(Math.random() * 10) + 3;

  switch (rideType) {
    case 'Economy':
      fare = 25;
      break;

    case 'Comfort':
      fare = 45;
      break;

    case 'Premium':
      fare = 70;
      break;

    case 'XL':
      fare = 90;
      break;
  }

  const driverNames = [
    'Kwame Mensah',
    'Michael Boateng',
    'Daniel Asare',
    'Yaw Osei',
    'Samuel Tetteh'
  ];

  const randomDriver = driverNames[Math.floor(Math.random() * driverNames.length)];

  result.style.color = '#111';

  result.innerHTML = `
    <h3>✅ Ride Confirmed</h3>
    <p><strong>Driver:</strong> ${randomDriver}</p>
    <p><strong>Pickup:</strong> ${pickup}</p>
    <p><strong>Destination:</strong> ${destination}</p>
    <p><strong>Ride Type:</strong> ${rideType}</p>
    <p><strong>ETA:</strong> ${eta} mins away</p>
    <p><strong>Payment:</strong> ${paymentMethod}</p>
    <p><strong>Estimated Fare:</strong> GH₵${fare}</p>
  `;
}
