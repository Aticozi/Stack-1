import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function  GcbScreen({navigation}) {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <Button title="About" onPress={()=> navigation.navigate('About')} />
        <Button title="Fran" onPress={()=> navigation.navigate("Fran")} />
            <Button title="Joana" onPress={()=> navigation.navigate("Joana")} />
            
    </View>

    
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
