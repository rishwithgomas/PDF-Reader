import { View, Text, StyleSheet, Dimensions } from 'react-native'
import React from 'react'
import Pdf from 'react-native-pdf';

const PdfRead = () => {
    const PdfSource = {uri :'https://ontheline.trincoll.edu/images/bookdown/sample-local-pdf.pdf',cache:true};
    return (
        <View style ={styles.container}>
            <Pdf
                trustAllCerts={false}
                source={PdfSource}
                style={styles.pdf}
                onLoadComplete={(numberOfPages,filePath)=>{
                    console.log(`Number of pages: ${numberOfPages}`);
                }}
            />
        </View>
  )
}

export default PdfRead

const styles = StyleSheet.create({
    container:{
        flex:1,
    },
    pdf:{
        flex:1,
        width:Dimensions.get('window').width,
        height:Dimensions.get('window').height,
    }
})