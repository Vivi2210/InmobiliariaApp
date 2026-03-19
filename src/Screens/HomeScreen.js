import React from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

//importamos la datda viviiii
import {tiposPropiedades} from '../Data/propiedades';
import { Button } from 'react-native/types_generated/index';



const HomeScreen = ({navigation}) => {
    const [tipoSeleccionado, setTipoSeleccionado] = React.useState(null); //los hooks siempre van antes de return
    
    const renderTipo = (item) =>{
        const selceccion= tipoSeleccionado?.id === item.id; //si el id del tipo seleccionado es igual al id del item, entonces es seleccionado 3= porque es estricta la validación
        return(
            <TouchableOpacity
                onPress={()=> setTipoSeleccionado(item)}

            >

                <View>
                    <Text>{item.tipo}</Text>
                    <Text>{item.descripcion}</Text>
                </View>
            </TouchableOpacity>

        )
    }

    const handonContinuar = () =>{
        if(tipoSeleccionado){
            navigation.navigate('ClienteScreen', {tipo: tipoSeleccionado})
        }

    }

    return (
        <SafeAreaView className= "flex-1 bg-gray-100"> 
            <View className = "flex-1 px-5 py-6"> 
                <Text>Cotizador Inmobiliario</Text>
                <Text>Selecciona el tipo de propiedad</Text>
                <FlatList
                    data={tiposPropiedades}
                    renderItem={renderTipo}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
      
                />
                <Button
                    onPress={handonContinuar}
                    disabled={!tipoSeleccionado}
                    title="Continuar"
                    className={`py-4 rounded-xl mb-4 ${tipoSeleccionado ? 'bg-blue-600' : 'bg-gray-300'} w-200`}
                />
            </View>
        </SafeAreaView>
    )
}

export default HomeScreen;