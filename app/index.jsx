import { SafeAreaView } from "react-native-safe-area-context"
import "../global.css"
// import './about.jsx'

import { Button, Image, ImageBackground, ScrollView, Text, View } from 'react-native'
const Home = () => {

    return (
        <ScrollView>
            <SafeAreaView className={'flex-1 justify-center items-center'}>

                <Text className={' text-2xl bg-green-300'}>Home page </Text>
                {/* <Image
                        source={require('../assets/adaptive-icon.png')}
                        className={'w-60 h-20'} /> */}

                <Image
                    source={{ uri: 'https://res.cloudinary.com/dgj1icpu7/image/upload/v1772521231/afzal-school/tvslsxjbjrtagufi21fy.webp' }}
                    style={{ width: 200, height: 200, objectFit: 'contain' }} />

                <Button title="press me" onPress={() => console.log('pressed')} />

            </SafeAreaView>
        </ScrollView>
    )
}

export default Home
