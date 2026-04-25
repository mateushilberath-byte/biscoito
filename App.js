import react from 'react';
import { useState } from 'react';
import { estilo } from './src/stylesheet/estilo';
import {Image, View, Text, TouchableOpacity} from 'react-native';

function App() {
  let frases = ['Guy was an interior decorator!',
    'His house looked like shit.',
    'He was gay, Gary Cooper?',
    'Fiber Optic cable, lot of money in this shit.',
    'How about the fact that i hate my shon?',
    'Ate without Table -3',
    'Your brother Billy, whatever happened there.',
    'The sacred and the propane.'
  ]
  let txt1 = "puxe uma frase..."
  let txt2 = "puxe uma frase nova..."
  let placeholder = "Alguma frase linda..."
  const [textoBotao, setTextoBotao] = useState(txt1);
  const [imgBiscoito, setImgBiscoito] = useState(require('./img/BS02_biscoito.png'));
  const [TextoFrase, setTextoFrase] = useState(placeholder)

  function alteraStatusBiscoito() {
    let NumRandom;
    if (textoBotao == txt1) {
      NumRandom = Math.floor(Math.random() * frases.length);
      setTextoFrase(frases[NumRandom]);
    setTextoBotao(txt2);
    setImgBiscoito(require('./img/BS01_biscoitoAberto.png'))
    }
    else {
      setTextoBotao(txt1)
      setImgBiscoito(require('./img/BS02_biscoito.png'))
      setTextoFrase(placeholder)
    }
  }
  return (
  <View style={estilo.areaFundo}>
    <View style={estilo.areaTitulo}>
      <Text style={estilo.titulo}>App de frases de Sopranos</Text>
    </View>

    <View style={estilo.areaImg}>
      <Image source={imgBiscoito}
        style={estilo.img} />
    </View>

    <View>
      <Text style={estilo.textoFrase}>{TextoFrase}</Text>
      <TouchableOpacity style={estilo.botao}
        onPress={alteraStatusBiscoito}>
        <View style={estilo.areaBotao}>
          <Image source={require('./img/gat.png')}
          style={{ marginRight: 20, width: 40, height: 40 }}/>
          <Text style={estilo.textoBotao}>{textoBotao}</Text>
        </View>
      </TouchableOpacity>
    </View>
  </View>
);
}
export default App;