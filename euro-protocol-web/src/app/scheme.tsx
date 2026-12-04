import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Button,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Point = {
  x: number;
  y: number;
  color: string;
};

export default function SchemeScreen() {
  const [points, setPoints] = useState<Point[]>([]);
  const [color, setColor] = useState('#007AFF');
  const [isDrawing, setIsDrawing] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileUri, setFileUri] = useState<string | null>(null);

  const addPoint = (e: any) => {
    const x = e.nativeEvent.locationX ?? e.nativeEvent.offsetX;
    const y = e.nativeEvent.locationY ?? e.nativeEvent.offsetY;
    if (typeof x === 'number' && typeof y === 'number') {
      setPoints((prev) => [...prev, { x, y, color }]);
    }
  };

  const handleAttachFile = () => {
    if (Platform.OS === 'web') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*,.pdf';
      input.onchange = (event: any) => {
        const file = event.target?.files?.[0];
        if (file) {
          setFileName(file.name);
          if (file.type.startsWith('image/')) {
            setFileUri(URL.createObjectURL(file));
          } else {
            setFileUri(null);
          }
        }
      };
      input.click();
    } else {
      setFileName('shema_dtp.jpg');
      Alert.alert('Файл', 'Прикріплено файл: shema_dtp.jpg');
    }
  };

  const handleFinish = () => {
    const msg = 'Європротокол оформлено!';
    if (Platform.OS === 'web') {
      window.alert(msg);
    } else {
      Alert.alert('Успіх', msg);
    }
    router.replace('/');
  };

  return (
    <ScrollView contentContainerStyle={styles.container} scrollEnabled={!isDrawing}>
      <Text style={styles.title}>Схема ДТП</Text>

      <Text style={styles.subtitle}>Намалюйте ескіз схеми ДТП:</Text>
      <View style={styles.tools}>
        <Button title="Синій" onPress={() => setColor('#007AFF')} color="#007AFF" />
        <Button title="Червоний" onPress={() => setColor('#FF3B30')} color="#FF3B30" />
        <Button title="Очистити" onPress={() => setPoints([])} color="#666" />
      </View>

      <View
        style={styles.canvas}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={(e) => {
          setIsDrawing(true);
          addPoint(e);
        }}
        onResponderMove={addPoint}
        onResponderRelease={() => setIsDrawing(false)}
      >
        {points.length === 0 && (
          <Text style={styles.placeholder}>Малюйте тут пальцем або мишкою</Text>
        )}
        {points.map((p, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { left: p.x - 3, top: p.y - 3, backgroundColor: p.color },
            ]}
          />
        ))}
      </View>

      <Text style={styles.subtitle}>Або прикріпіть файл зі схемою:</Text>
      <Button title="Прикріпити файл" onPress={handleAttachFile} color="#444" />

      {fileName && (
        <View style={styles.fileBox}>
          <Text>Прикріплено: {fileName}</Text>
          {fileUri && <Image source={{ uri: fileUri }} style={styles.preview} />}
        </View>
      )}

      <Button title="ОФОРМИТИ ПРОТОКОЛ" onPress={handleFinish} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  tools: {
    flexDirection: 'row',
    gap: 10,
  },
  canvas: {
    height: 240,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    backgroundColor: '#fff',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    color: '#aaa',
  },
  dot: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  fileBox: {
    gap: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
  },
  preview: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
  },
});
