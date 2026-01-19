import { Ionicons } from "@expo/vector-icons"
import { TextInput, View } from "react-native"

const SearchBar = ({style}) => {
    return (
       
        <View>
            <View style={{flexDirection: "row", gap: 12, ...style, alignItems: "center", marginLeft: 30}} >
                    <TextInput keyboardType="default" placeholder="search" placeholderTextColor="white" style={{ borderRadius: 100, borderWidth: 1, borderColor: "grey", paddingLeft: 18, height: 35,  width: "82%", textAlignVertical: "center" }} /> 
                    <Ionicons name="chatbox-ellipses" size={30} color="white" />
                </View> 
           
        </View>
                
           
       
    )
}

export default SearchBar