import React, {useState} from "react";
import {View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Alert} from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeScreen from "./HomeScreen";

const ClienteScreen = ({navigation, route}) => { //el route es para recibir parametros de la pantalla anterior
    const {tipoPrpiedades} = route.params; //desestructuramos el tipo de propiedad que recibimos de la pantalla anterior

    const [nombre, setNombre] = useState('');
    const [cedula, setCedula] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');

    //funcion para validar el formulario (.trim es para validar que en efecto no este vacio)
    const validarFormulario = () => {
        if(!nombre.trim() && !cedula.trim()){
            Alert.alert('campo requerido', 'El nombre y la cedula son campos obligatorios');
            return;
        }
        navigation.navigate('CotizacionScreen', {tipo: tipoPrpiedades, 
            cliente:{
            nombre: nombre.trim(),
            cedula: cedula.trim(),
            telefono: telefono.trim(),
            email: email.trim()
        },
    }
    )
    }


    return(

            <SafeAreaView>
                <KeyboardAvoidingView className="flex-1">
                    <ScrollView>
                        <Text>Datos cliente</Text>
                        <Text> Cotizacndo la propiedad {tipoPrpiedades.tipo}</Text>

                        <Text>Nombre completo</Text>
                        <TextInput
                            placeholder="Ej: Viviana Moreno"
                            placeholderTextColor= "#dd9595"
                            value={nombre}
                            onChangeText={setNombre}
                        />
                        <Text>numero cedula</Text>
                        <TextInput
                            placeholder="Ej: 223123"
                            placeholderTextColor= "#a5d6ef"
                            value={cedula}
                            onChangeText={setCedula}
                        />

                        <Text>telefono</Text>
                        <TextInput
                            placeholder="Ej: 321321"
                            placeholderTextColor= "#d6eed2"
                            value={telefono}
                            onChangeText={setTelefono}
                        />

                        <Text>email</Text>
                        <TextInput
                            placeholder="Ej: viviana@correo.com"
                            placeholderTextColor= "#e6ecbf"
                            value={email}
                            onChangeText={setEmail}
                        />

                        <TouchableOpacity
                            onPress={validarFormulario}>
                            <Text>Cotizar</Text>
                        </TouchableOpacity>

                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
    )

}
export default ClienteScreen;