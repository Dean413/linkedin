import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ImageContainer from '../components/image-container';
import PostContainer from "../components/post-container";
import SearchBar from '../components/search-bar';

const LinkedInPage = () => {
  return (
    <SafeAreaView style={{backgroundColor: "#000000dd", flex: 1}}>
        <ScrollView>
          <View style={{flexDirection: "row"}}>
            <ImageContainer source={require("../assets/images/profile_picture.jpg")} containerStyle={{width: 35, height: 35 }} style={{borderRadius: 25, marginLeft: 20}} />
            <SearchBar />
          </View>

          <View style={{backgroundColor: "black", padding: 3, marginTop: 6, marginBottom: 12, width: "100%"}}></View>
          
          <PostContainer username ="CodeAlpha"
            no_of_followers ="395,727"
            days_ago = "3h"
            no_of_reactions={78} 
            post_content ={
              "Calling all B.Tech, BCA, MCA, and B.sc Students! \n\n" + "Stop waiting for the 'perfect time'. Start building your career today with CodeAlpha, Gain experience, work on live projects and get certified. \n\n" + "Open Positions for Interns & Freshers in: Full Stack Development AI and Machine Learning Data Science Android/iOS Dev"
            }
            no_of_comment = {27} 
            no_of_repost = {55}
            image_src = {require("../assets/images/facebook-background.jpg")}
            profile_image ={require("../assets/images/second_post.jpeg")} 
          />

          <PostContainer 
            username ="Shadab Alam Khan"
            no_of_followers = "395,727"
            days_ago = "1d"
            no_of_reactions={23}
            post_content={
              "React Developers, here's a quick challenge for you. \n\n" + "This may seem straightforward, but it's more complex than it appears. Below is a small snippet from React 18 that tests state updates and asynchronous behaviour. \n\n" +  "What will this code log when the button is clicked? \n\n" + "Take a moment to think it through - don't run it. Share your answer in the comments (A/B/C/D). \n\n" + "I will provide the correct answer along with the reasoning after some discussion. Let's see how many truly understand the inner workings of React state"
            }
            no_of_comment = {2} 
            no_of_repost ={56} 
            image_src={require("../assets/images/second_post.jpeg")}
            profile_image={require("../assets/images/facebook-background.jpg")}
          />

          <PostContainer
            username= "Verto" 
            no_of_followers= "37,527" 
            days_ago= "6 hrs ago"
            no_of_reactions={99}
            post_content= {
              "Discover how verto can transform payments in Ivory Coast's cocoa industry. \n\n" + "This whitepaper explores challenges faced by farmers and cooperatives and oulines how digital payment solutions can drive efficiency, transparency, and financial inclusion across the entire supply chain. \n\n" + "Download now to learn how your business can support and benefit from a more resilient cocoa economy"
            }
            no_of_comment={26} 
            no_of_repost={18}
            image_src={ require("../assets/images/third_post.jpeg")}
            profile_image= {require("../assets/images/fifth_post.jpeg")}
          />

          <PostContainer 
            username= "David Ogechukwu"
            profile= "Christian(Believer) || Frontend Developer"
            days_ago= "4d"
            no_of_reactions={39}
            post_content= {
              "Django is more powerful than FastApi. \n\n" +  "Django comes with a lot of batteries included, authentication. admin panel, ORM, templates, and mre which makes it excellent for building full-pledged web applications quickly, with Django REST framework (DRF), Django can also handle API development as well. I belive choosing between these two still falls down to the kind of project you're working on and what you aim to achieve"
            }
            no_of_comment= {22} 
            no_of_repost= {16} 
            image_src= {require("../assets/images/fifth_post.jpeg")}
            profile_image= {require("../assets/images/third_post.jpeg")}
          />

          <PostContainer 
            username= "Cecilia Onwuha" 
            profile= "Frontend Developer | Tech Enthusiast | React.js"
            days_ago= "5d" 
            post_content= {
              "3 Costly Mistakes Beginners Make in Web Development  \n\n" + "1. Learning without a roadmap \n" + "Jumping from one resource to another without understanding the    fundamentals can distort your learning process. \n\n" + "2. Using outdated learning resources \n" + "I recently came across a paid course that still teaches var instead of let. While var isn't deprecated, it can introduce bugs and make debugging harder. \n\n" + "3. Juggling too many resources at once \n" + "Too may tutorials, courses, and opinions without direction will slow you down and keep you stuck"
            } 
            no_of_comment= {29} 
            no_of_repost= {33} 
            no_of_reactions={88}
            image_src= {require("../assets/images/fourth_post.jpeg")}
            profile_image= {require("../assets/images/sixth_post.jpeg")}
          />
          
          <PostContainer 
            username= "Promise Akpabio"
            profile="Frontend Devleoper | Aspiring Fullstack Developer"
            days_ago= "1d" 
            post_content= {
              "A Javascript concept I learnt yesterday: \n\n" + "Prototypes. \n\n" + "In Javascript, objects don't just hold their own properties, they delegate behaviour through a prototype chain. \n\n" + "This means you can define methods once and have every related object access them without duplication" 
            }
            no_of_comment= {21} 
            no_of_repost= {63}
            no_of_reactions={21}
            image_src= {require("../assets/images/sixth_post.jpeg")}
            profile_image={require("../assets/images/third_post.jpeg")}
          />
          
          <PostContainer 
            username= "Verto"
            no_of_followers= "37,324 followers" 
            days_ago= "promoted" 
            post_content= {
              "Discover the latest macroeconomic insights shaping Africa's frontier markets in Verto's Summer 2025 Pan-Africa Update From a stabilising Naira in Nigeria to monetary shifts in Tanzania and currency risks in Kenya, this report is essential reading for finance leads, treasurers, and global businesses operating across the continent. \n\n" + "Stay informed. Navigate volatility. Unlock opportunities. \n\n" + "Download the full report now."
            } 
            no_of_comment= {222} 
            no_of_repost= {56}
            no_of_reactions={12}
            profile_image={ require("../assets/images/sixth_post.jpeg")}
          />

          <PostContainer 
            username= "Chibozor Philip"
            profile="Backend Developer | UI/UX"
            days_ago= "3d" 
            post_content= {
              "Why I Often Choose React Over Next.js for Big Projects \n\n" + "Whenever i'm working on a large project, my go to is usually React. Not because Next.js isn't great, it is but because React gives me the freedom to build things my way. \n\n" + "I like being intentional about decisions like routing, app structure and how data moves through the system. With React, I'm not forced into patterns I may not need from day one. I can start simple, then introduce tools and optimizations as the project grows and the real requirements become clearer"
            } 
            no_of_comment= {39} 
            no_of_repost= {256}
            no_of_reactions={96}
            profile_image={ require("../assets/images/third_post.jpeg")}
          />

          <PostContainer 
            username= "Mahnoor Faisal"
            profile="Front-End & Web Developer | IT Intern"
            days_ago= "6d" 
            post_content= {
              "Shameless Upwork Plugin \n\n" + "Through Haseeb Shah mentoring and video help, I have updated my Upwork profile and changed a couple of things. \n\n" + "So far, no new clients, but now I feel more confident and hopeful that my proposals will be accepted"
            } 
            no_of_comment= {201} 
            no_of_repost= {565}
            no_of_reactions={205}
            profile_image={ require("../assets/images/first_post.jpeg")}
          />
          
          <PostContainer
            username= "Dhanraj G"
            profile="CTO & Co-founder for Quichyre AI job"
            days_ago= "1d" 
            post_content= {
              "URGENT HIRING \n" + "We're Hiring: Data Scientists/ML Engineers (0-3 years) \n\n" + "At Pinch AI, we're building production-grade AI to tackle e-cormmerce return abuse and fraud at scale \n\n" + "What you'll work on: \n" + "1)unstructured & unlabeled data \n" + "2)Identity resolution \n" + "3)Anomaly Scoring \n" + "4)Agentic AI systems \n" + "5)Fraud and abuse detection \n\n" + "Who we're looking for: \n" + "0-3 years experience (Data Scientist / ML Engineer) \n" + "Strong problem-solving mindset \n" + "Hands-on ML/AI project experience \n\n" + "Location: Remote"
            }
            no_of_comment= {112} 
            no_of_repost= {516}
            no_of_reactions={33}
            profile_image={require("../assets/images/facebook-background.jpg")}
          />
        </ScrollView>
    </SafeAreaView>
  )
}

export default LinkedInPage