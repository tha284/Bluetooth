import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';

const API_URL = 'http://172.27.160.1:3000/status';

const PURPLE_DARK = '#6828b9';
const PURPLE_DEFAULT = '#8C67C4'; 
const GREEN_PASTEL = '#B2FBA5'; 
const RED_PASTEL = '#FFB3B0'; 
const BACKGROUND_COLOR = '#f0ead2';
const CARD_BACKGROUND = '#c5bcb7';
const TEXT_COLOR_LIGHT = '#FFFFFF';

export default function App() {
  const [status, setStatus] = useState('Desconhecido');

  async function enviarStatusParaAPI(bluetoothStatus) {
    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bluetooth: bluetoothStatus,
        }),
      });

      if (resposta.ok) {
        const dados = await resposta.json();
        console.log('Status enviado com sucesso. Resposta da API:', dados);
      } else {
        console.error('Erro ao enviar status para a API. Status HTTP:', resposta.status);
        Alert.alert('Erro de API', `Não foi possível enviar o status. Status HTTP: ${resposta.status}`);
      }
    } catch (error) {
      console.error('Erro de conexão com a API:', error);
      Alert.alert('Erro de Conexão', 'Não foi possível conectar-se ao servidor da API.');
    }
  }
  
  async function verificarBluetooth() {
    try {
      const habilitado = await RNBluetoothClassic.isBluetoothEnabled();
      const novoStatus = habilitado ? 'Ativo' : 'Desativado'; 
      setStatus(novoStatus); 
      Alert.alert('Bluetooth', novoStatus);
      await enviarStatusParaAPI(novoStatus);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível acessar o Bluetooth');
    }
  }

  const getStatusColorStyle = () => {
    switch (status) {
      case 'Ativo':
        return styles.statusActive;
      case 'Desativado':
        return styles.statusInactive;
      case 'Desconhecido':
      default:
        return styles.statusDefault;
    }
  };

  const getStatusTextStyle = () => {
    return styles.statusText;
  };


  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>Conexão</Text>
        
        <View style={styles.bluetoothBox}>
          <Text style={styles.subTitle}>BLUETOOTH</Text>
        </View>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status</Text>
        
        <View style={[styles.statusContentBase, getStatusColorStyle()]}>
          <Text style={getStatusTextStyle()}>{status}</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={verificarBluetooth}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Verificar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BACKGROUND_COLOR,
    padding: 25,
  },
  
  titleContainer: {
    flexDirection: 'column', 
    alignItems: 'center', 
    marginBottom: 15,
  },

  mainTitle: {
    fontSize: 60,
    fontWeight: '900',
    color: PURPLE_DARK,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    marginBottom: 0, 
  },
  
  bluetoothBox: {
    backgroundColor: PURPLE_DARK,
    paddingHorizontal: 5,
    paddingVertical: 3,
    marginLeft: 140,
    marginTop: -10,
  },
  
  subTitle: {
    fontSize: 16, 
    fontWeight: 'bold',
    color: BACKGROUND_COLOR,
    textAlign: 'center',
  },
  
  card: {
    backgroundColor: CARD_BACKGROUND,
    borderRadius: 20,
    paddingVertical: 30,
    marginBottom: 40,
    alignItems: 'center',
    width: '80%',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: PURPLE_DARK,
    marginBottom: 20,
  },
  
  statusContentBase: {
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 30,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusDefault: {
    backgroundColor: 'rgba(104, 40, 185, 0.48)',
  },
  statusActive: {
    backgroundColor: GREEN_PASTEL,
  },
  statusInactive: {
    backgroundColor: RED_PASTEL,
  },

  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: TEXT_COLOR_LIGHT,
  },
  
  button: {
    backgroundColor: PURPLE_DARK,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    elevation: 5,
    shadowColor: PURPLE_DARK,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    width: '80%',
    minHeight: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: TEXT_COLOR_LIGHT,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});