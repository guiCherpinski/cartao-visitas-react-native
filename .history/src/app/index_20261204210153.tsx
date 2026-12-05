import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';

export default function Index() {
 return (
   <View>
    <Image source={require('./minha-imagem')}>

    </Image>
   </View>
 );
}

const styles = StyleSheet.create({

})