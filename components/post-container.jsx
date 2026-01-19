import { Entypo, Feather, FontAwesome5, Foundation, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ImageContainer from "./image-container";

const PostContainer = ({username, image_src, profile_image, no_of_followers, profile, days_ago, post_content, no_of_reactions, no_of_comment= 2, no_of_repost=2,}) => {
    const [readMore, setReadMore] = useState(false)
    const postContentLength = post_content.length
    const [like, setLike] = useState(false)
    const [repost, setRepost] = useState(false)
   
    return (   
        <View style={{marginHorizontal: "auto", width: "100%"}}>
            <View style={{flex: 1, flexDirection: "row", gap: 10, alignItems: "center"}}>
                <ImageContainer  source={profile_image} containerStyle={{width: 60, borderRadius: 0, height: 60, marginLeft: 15 }} />
                <View >             
                    <Text style={{color: "white", fontWeight: "bold"}}>{username}</Text>
                    {no_of_followers && (<Text style={style.content}>{no_of_followers} followers</Text>)}
                    {profile && (<Text style={style.content}>{profile}</Text> )}
                    <Text style={style.content}>{days_ago}</Text>   
                </View>       
            </View>

            <View style={{marginTop: 14}}>
                <View>
                    <Text  numberOfLines={readMore ? undefined : 3} style={[style.content, style.padding]}>
                    {post_content}
                    {!readMore && post_content?.length > 80 && "..."}
                    </Text>
                    {postContentLength > 80 && (
                        <Pressable style={style.padding} onPress={() => setReadMore(!readMore)}>
                            <Text style={{color: "#c2b8b8"}}>
                                {readMore ? "Read less" : "Read more"}
                            </Text>
                        </Pressable>
                    )}
                </View>
                     
                {image_src && ( <ImageContainer source={image_src} style={{height: 500, width: 500}} /> )}
               
                <View style={{flexDirection: "row", marginTop: 18}}>
                    <View style={{flexDirection: "row", marginLeft: 6, gap: 0}}>
                        <View style={{backgroundColor: "blue", borderRadius: "100%", borderWidth: 2, borderColor: "white", width: 20, padding: 1, marginLeft: 5}}>
                            <Foundation name="like" size={14} color="white" />
                        </View>
                        <View style={{backgroundColor: "yellow", borderRadius: "100%", borderWidth: 2, borderColor: "white", width: 20, padding: 1}}>
                            <MaterialCommunityIcons name="lightbulb-on-80" size={14} color="black" />
                        </View>
                        <View style={{backgroundColor: "red", borderRadius: "100%", borderWidth: 2, borderColor: "white", width: 20, padding: 1}}>
                            <Entypo name="heart" size={14} color="white"  />
                        </View>
                        <Text style={{textAlign: "center", color: "#c2b8b8"}}>{no_of_reactions}</Text>
                    </View>
                        
                    <View style={{flexDirection: "row", justifyContent: "flex-end", gap: 8, marginLeft: 180}}>
                        <Text style={style.content}>{no_of_comment} comments</Text>
                        <Text style={style.content}>{no_of_repost} reposts</Text>
                    </View>
                </View>    
            </View>

            <View style={{borderColor: "grey", borderWidth: 0.2, marginTop: 15 }}></View>

            <View style={{display: "flex",  flexDirection: "row", justifyContent: "space-around", marginVertical: 6}}>
                <Pressable onPress={() => setLike(!like)}><FontAwesome5 name="thumbs-up"  size={22} color={like ? "blue" : "white"} style={{textAlign: "center", marginBottom:6, transform: [{scaleX : -1}]}}/><Text style={{color: like ? "blue" : "white"}}>{!like ? "Like" : "Liked"}</Text></Pressable>
                <Pressable><Ionicons  name="chatbubble-outline" size={22} color="white" style={{textAlign: "center", marginBottom:6}}/><Text style={style.content}>Comment</Text></Pressable>
                <Pressable onPress={() => setRepost(!repost)}><Feather name="repeat" size={22} color={repost ? "blue" : "white"} style={{textAlign: "center", marginBottom:6}}/><Text style={{color: repost ? "blue" : "white"}}>{!repost ? "Repost" : "Reposted"}</Text></Pressable>
                <Pressable><Feather name="send" size={22} color= "white" style={{textAlign: "center", marginBottom:6}}/><Text style={style.content}>Send</Text></Pressable>
            </View>
            <View style={{ marginBottom: 20, backgroundColor: "black", padding: 2, }}></View>
            
        </View>
    )

    
}

export default PostContainer

const style = StyleSheet.create ({
        content: {
            color: "white"
        },

        padding: {
           paddingHorizontal: 12
        }
    })