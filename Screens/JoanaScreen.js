import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function  JoanaScreen({navigation}) {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <Button title="About" onPress={()=> navigation.navigate('About')} />
        <Button title="Fran" onPress={()=> navigation.navigate("Fran")} />
            <Button title="Home" onPress={()=> navigation.navigate("Home")} />
               <Button title="Gcb" onPress={()=> navigation.navigate("Gcb")} />

    </View>

    
    
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
