import { Image, View } from "react-native"

const ImageContainer = ({source, style, containerStyle}) => {
    return (
       
            <View style={{...containerStyle}}>
                <Image source={(source)} style={{width: "100%", height: "100%", resizeMode: "cover", ...style}}  /> 
            </View>
       
    )
}
export default ImageContainer