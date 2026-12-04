import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const MAP_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map').setView([50.4501, 30.5234], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    var marker = null;
    map.on('click', function(e) {
      var lat = e.latlng.lat.toFixed(5);
      var lng = e.latlng.lng.toFixed(5);
      if (marker) {
        marker.setLatLng(e.latlng);
      } else {
        marker = L.marker(e.latlng).addTo(map);
      }
      window.parent.postMessage({ type: 'map-click', lat: lat, lng: lng }, '*');
    });
  </script>
</body>
</html>
`;

export default function LocationScreen() {
  const [mode, setMode] = useState<'text' | 'map'>('text');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<{ lat: string; lng: string } | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'map-click') {
        setCoords({ lat: event.data.lat, lng: event.data.lng });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Місце події</Text>

      <View style={styles.tabs}>
        <Button
          title="Ввести текстом"
          onPress={() => setMode('text')}
          color={mode === 'text' ? '#007AFF' : '#999'}
        />
        <Button
          title="Точка на карті"
          onPress={() => setMode('map')}
          color={mode === 'map' ? '#007AFF' : '#999'}
        />
      </View>

      {mode === 'text' ? (
        <View style={styles.box}>
          <Text>Вкажіть адресу або орієнтир місця ДТП:</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="м. Київ, вул. Хрещатик, 1"
            multiline
          />
        </View>
      ) : (
        <View style={styles.box}>
          <Text>Натисніть на карту, щоб позначити місце події:</Text>
          {Platform.OS === 'web' ? (
            <View style={styles.mapFrame}>
              <iframe
                title="Карта місця події"
                srcDoc={MAP_HTML}
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </View>
          ) : (
            <Text style={styles.hint}>
              Інтерактивна веб-карта Leaflet доступна у браузері.
            </Text>
          )}
          {coords ? (
            <Text style={styles.coords}>
              Обрані координати: {coords.lat}, {coords.lng}
            </Text>
          ) : (
            <Text style={styles.hint}>Точку ще не обрано</Text>
          )}
        </View>
      )}

      <Button title="ПРОДОВЖИТИ" onPress={() => router.push('/scheme')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  tabs: {
    flexDirection: 'row',
    gap: 10,
  },
  box: {
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  mapFrame: {
    height: 320,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    overflow: 'hidden',
  },
  coords: {
    fontWeight: 'bold',
  },
  hint: {
    color: 'gray',
  },
});
