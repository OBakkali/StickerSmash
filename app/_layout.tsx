import { Stack } from "expo-router";
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return( <>

      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown : false}} />
      </Stack>
      <StatusBar style='light'/>
</>


    // <Stack >
    //   <Stack.Screen name="index" options={{ 
    //     headerTitle:  'Sticker Smash',
    //     headerLeft: () => <></> ,
    //   }}/>
    //   <Stack.Screen name="about" options={{ title:  'about '}} />
    // </Stack>
  ) ;
}