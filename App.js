import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { Checkbox, RadioButton } from 'react-native-paper';
import { Picker } from 'react-native-web';

export default function App() {
  
  const [tamanho, setTamanho] = useState('');
  const [nome, setNome] = useState('');   
  const [telefone, setTelefone] = useState('');   
  const [endereco, setEndereco] = useState(''); 

  const [Notificar, setNotificar] = useState(false);
  const [frangoCatupiry, setFrangoCatupiry] = useState(false);
  const [calabresa, setCalabresa] = useState(false);
  const [portuguesa, setPortuguesa] = useState(false);
  const [mussarela, setMussarela] = useState(false);
 

  
  return (
    <ScrollView style={{margin:10}}>
      <View style={styles.container}>

        <View>
          <Text style={{fontSize:35,  fontWeight:'bold'}}>Pedido de Pizza 🍕 </Text>
        </View>

        <View style={{alignItems:'flex-start'}}>
          <Text>Nome Completo:</Text>
          <TextInput style={styles.TextInput} value={nome} onChangeText={(texto) => setNome(texto)} placeholder='Digite seu nome'/>
        </View>

        <View style={{alignItems:'flex-start'}}>
          <Text>Telefone:</Text>
          <TextInput style={styles.TextInput} value={telefone} onChangeText={(texto) => setTelefone(texto)} placeholder='Digite seu nome'/>
        </View>

        <View style={{alignItems:'flex-start'}}>
          <Text>Endereço:</Text>
          <TextInput style={styles.TextInput} value={endereco} onChangeText={(texto) => setEndereco(texto)} placeholder='Endereco'/>
        </View>


        <View>
          <Text style={styles.h1 && {fontSize:20}}>Escolha um tamanho</Text>
          
          <View style={{alignItems:"flex-start", textAlign:'right'}} >
            <RadioButton.Group onValueChange={op=> setTamanho(op)} value={tamanho}  >
              <RadioButton.Item label='pequena' value='1001' position="leading" />
              <RadioButton.Item label='média' value='1002' position="leading"/>
              <RadioButton.Item label='grande' value='1003' position="leading"/>
            </RadioButton.Group>
          </View>

        </View>

        <View>
          <Text style={{fontSize:20}}>Sabor:</Text>

          <View style={{alignItems:"flex-start"}}>
            <Checkbox.Item label='mussarela' position="leading" status={mussarela ? 'checked': 'unchecked'} onPress={()=>{setMussarela(!mussarela)}}/>
            <Checkbox.Item label='portuguesa' position="leading" status={portuguesa ? 'checked': 'unchecked'} onPress={()=>{setPortuguesa(!portuguesa)}}/>
            <Checkbox.Item label='calabresa' position="leading" status={calabresa ? 'checked': 'unchecked'} onPress={()=>{setCalabresa(!calabresa)}}/>
            <Checkbox.Item label='frango com catupiry' position="leading" status={frangoCatupiry ? 'checked': 'unchecked'} onPress={()=>{setFrangoCatupiry(!frangoCatupiry)}}/>
          </View>

        </View>

        <View>
          <Text style={{fontSize:20}}>borda</Text>

          <Picker>
            <Picker.Item label='escolher' value=''/> 
            <Picker.Item label='sim' value='sim'/> 
            <Picker.Item label='não' value='nao'/> 
            
          </Picker>

        </View>

        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#fff',alignItems: 'flex-start',justifyContent: 'center', margin:10},
  TextInput: {borderWidth: 1, borderColor:'black', borderRadius:5, padding: 5, },
  h1:        {fontSize:15, textAlign:'right', marginTop:10, marginBottom: 10}
});
