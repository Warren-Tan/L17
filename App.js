import React,{useState, useEffect} from 'react';
import { FlatList, StyleSheet, StatusBar, Text, Image, TextInput, View} from 'react-native';

let originalData = [];

const styles = StyleSheet.create({
    opacityStyle: {
        borderWidth: 1,
    },
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
        alignSelf: 'flex-start',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    cardStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    imageDisplay: {
        width: 300,
        height: 400,
        resizeMode: 'contain',
        marginTop: 5
    },
    headerContainer: {
        width: 300,
        height: 100,
        margin: 10,
        alignSelf: 'center',
        alignItems: 'center',
    }
});

const App = () => {
    const [myData, setMyData] = useState([]);

    //add fetch() and useEffect() - Ex1
    useEffect(()=> {
        const myurl = "https://onlinecardappwebservices-qtad.onrender.com/allcards"
        fetch(myurl)
            .then((response)=>{
                return response.json();
            })
            .then((myJson)=>{
                setMyData(myJson)
                originalData=myJson;
            })
    },[])

    const renderItem = ({item, index}) => {
        let url = item.num;
        return (
            <View>
                <Text style={{borderWidth:1}}>{item.card_name}</Text>
                <Image source={{uri:item.card_pic}} style={styles.imageDisplay}/>
            </View>
        );
    };

    const FilterData = (text) => {
        if (text!='') {
            let myFilteredData = originalData.filter((item) =>
                item.card_name.toLowerCase().includes(text.toLowerCase()));
            setMyData(myFilteredData);
        }
        else {
            setMyData(originalData);
        }
    }

    return (
        <View>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={{borderWidth:1}} onChangeText={(text)=>{FilterData(text)}} />
            <FlatList data={myData} renderItem={renderItem} />
        </View>
    );
}

export default App; //testing