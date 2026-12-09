import React from 'react';
import { StyleSheet, Image, ImageBackground, View, Text } from 'react-native';

export default function Index() {
  return (
    <ImageBackground 
      source={require('./coiso-azuliclis.png')} 
      resizeMode="cover"
      style={styles.background}
    >
      <View>
        <Image source={require('./transferir.png')} style={styles.logoWeg} />
      </View>
        
      <View>
        <Image source={require('./minha-imagem.jpg')} style={styles.image} />
        <Text style={styles.textName}>
          Guilherme Cherpinski
        </Text>
        <Text style={styles.workText}>
          Desenvolvedor Back-End
        </Text>
      </View>

      <View style={styles.placeContacts}>
        <View style={styles.contacts}>
          <Image source={require('./gmail.png')} style={styles.iconsSize} />
        </View>

        <View style={styles.contacts}>
          <Image source={require('./instagram (2).png')} style={styles.iconsSize} /> 
        </View>
        
        <View style={styles.contacts}>
          <Image source={require('./linkedin (1).png')} style={styles.iconsSize} />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1, // Garante que o background ocupe a tela inteira
    justifyContent: 'space-around',
    width : 431,
    height : 932,
  },
  image: {
    width: 150,
    borderRadius: 75,
    height: 150,
    alignSelf: "center",
    marginTop: 20,
    resizeMode: "cover",
  },
  textName: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 15,
    color: "white",
  },
  workText: {
    textAlign: "center",
    fontSize: 12,
    color: "white",
  },
  iconsSize: {
    width: 50,
    height: 50,
  },
  placeContacts: {
    gap: 20,
    justifyContent: "center",
    flexDirection: "row",
    padding: 35,
    backgroundColor: "#8dcfec",
    borderRadius: 15,
    marginHorizontal: 20,
  },
  contacts: {
    backgroundColor: "#93c777",
    padding: 10,
    borderRadius: 15,
  },
  logoWeg: {
    width: 100,
    height: 80,
    alignSelf: "center",
  },
});