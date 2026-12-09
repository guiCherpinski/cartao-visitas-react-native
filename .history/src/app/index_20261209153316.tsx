import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { Image } from 'react-native';

export default function Index() {
 return (
   <View>
    <View>
      <Image source={require('./transferir.png')} style={styles.logoWeg}/>
    </View>

    <View>
      <Image source={require('./coiso-azuliclis.png')} style={styles.azuliclis}/>
      
      <View>
        <Image source={require('./minha-imagem.jpg')} style={styles.image}/>

        <Text style={styles.textName}>
          Guilherme Cherpinski
        </Text>

        <Text style={styles.workText}>
          Desenvolvedor Back-End
        </Text>
      </View>
    </View>

    <View style={styles.placeContacts}>
      <View style={styles.contacts}>
        <Image source={require('./gmail.png')} style={styles.iconsSize}/>
      </View>

      <View style={styles.contacts}>
        <Image source={require('./instagram (2).png')} style={styles.iconsSize}/> 
      </View>
      
      <View style={styles.contacts}>
        <Image source={require('./linkedin (1).png')} style={styles.iconsSize}/>
      </View>
    </View>
   </View>
 );
}

const styles = StyleSheet.create({
  //firstView : {
  //  backgroundColor : "purple",
  //  borderBottomLeftRadius : 15,
  //  borderBottomRightRadius : 15,
  //  height : 240,
  //},
  image : {
    width : 150,
    borderRadius : 75,
    height : 150,
    alignSelf : "center",
    marginTop : 20,
    resizeMode : "cover",
  },
  textName : {
    fontSize : 20,
    textAlign : "center",
    fontWeight : "bold",
    marginTop : 15,
    color : "white",
  },
  workText : {
    textAlign : "center",
    fontSize : 12,
    color : "white",
  },
  iconsSize : {
    width : 50,
    height : 50,
  },
  placeContacts : {
    gap : 20,
    justifyContent : "center",
    flexDirection : "row",
    padding : 35,
    backgroundColor : "#8dcfec",
    borderRadius : 15,
  },
  contacts : {
    backgroundColor : "#93c777",
    padding : 10,
    borderRadius : 15,
  },
  azuliclis : {
    width : 430,
    height : 600,
  },
  logoWeg : {
    width : 60,
    height : 40,
    justifyContent : "center",
    alignItems : "center",
    alignSelf : "center",
  },

})