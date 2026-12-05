import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';

export default function Index() {
 return (
   <View>
    <Image source={require('./minha-imagem.jpg')} style={styles.image}/>

    <Text>
      Guilherme Cherpinski
    </Text>

   </View>
 );
}

const styles = StyleSheet.create({
  image : {
    width : "50%",
    borderRadius : "100%",
    height : "50%",
  }
})