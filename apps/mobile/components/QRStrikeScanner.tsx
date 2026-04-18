import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';

interface QRStrikeScannerProps {
  onScan: (data: string) => void;
  onCancel: () => void;
}

export const QRStrikeScanner: React.FC<QRStrikeScannerProps> = ({ onScan, onCancel }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string, data: string }) => {
    setScanned(true);
    onScan(data);
  };

  if (hasPermission === null) {
    return <View style={styles.center}><Text style={styles.text}>Requesting camera permission...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.center}><Text style={styles.text}>No access to camera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.overlay}>
        <View style={styles.target} />
        <Text style={styles.hint}>Scan Target's QR to confirm Strike</Text>
        <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>CANCEL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: 'black',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  text: {
    color: 'white',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  target: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#ff4f1a',
    backgroundColor: 'transparent',
    borderRadius: 20,
  },
  hint: {
    color: 'white',
    marginTop: 20,
    fontWeight: 'bold',
  },
  cancelBtn: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  cancelText: {
    color: 'white',
    fontWeight: 'bold',
  }
});
