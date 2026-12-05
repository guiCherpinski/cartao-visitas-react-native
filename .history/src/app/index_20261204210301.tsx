import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';

export default function Index() {
 return (
   <View>
    <Image source={require.('./minha-imagem.heic')}/>

    <Text>
      Guilherme Cherpinski
    </Text>

   </View>
 );
}

const styles = StyleSheet.create({

})