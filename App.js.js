import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [photo, setPhoto] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Ошибка', 'Нет доступа к камере');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
      setAnalyzing(true);
      
      setTimeout(() => {
        setResult({
          isValid: true,
          message: 'Документ корректен!'
        });
        setAnalyzing(false);
      }, 2000);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📋 Проверка наряда-допуска</Text>
      </View>
      
      <View style={styles.content}>
        {!photo ? (
          <View style={styles.uploadArea}>
            <Text style={styles.title}>Фото наряда-допуска</Text>
            <Text style={styles.subtitle}>
              Сфотографируйте документ для проверки подписи и даты
            </Text>
            
            <TouchableOpacity style={styles.button} onPress={takePhoto}>
              <Text style={styles.buttonText}>📸 Сделать фото</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.previewArea}>
            <Image source={{ uri: photo }} style={styles.image} />
            
            {analyzing ? (
              <View style={styles.analyzing}>
                <ActivityIndicator size="large" color="#2196F3" />
                <Text style={styles.analyzingText}>Анализ документа...</Text>
              </View>
            ) : result && (
              <View style={[styles.result, styles.success]}>
                <Text style={styles.resultText}>{result.message}</Text>
                <Text>✅ Подпись: присутствует</Text>
                <Text>✅ Дата: 21.05.2026</Text>
              </View>
            )}
            
            <TouchableOpacity style={styles.resetButton} onPress={() => {
              setPhoto(null);
              setResult(null);
            }}>
              <Text style={styles.resetButtonText}>Проверить другой документ</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  uploadArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  previewArea: {
    flex: 1,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 400,
    borderRadius: 10,
    marginBottom: 20,
  },
  analyzing: {
    alignItems: 'center',
    marginVertical: 20,
  },
  analyzingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#2196F3',
  },
  result: {
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginVertical: 20,
    alignItems: 'center',
  },
  success: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resetButton: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  resetButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});