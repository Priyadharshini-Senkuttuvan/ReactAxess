import React from 'react'
import { UserContext } from '../App'

// const Footer = () => {
//   return (
//     <div>Footer</div>
//   )
// }

// export default Footer

class Footer extends React.Component{
    
    render(){
       
        return(
            <footer>
                <UserContext.Consumer>
                    {
                         ({user})=>{
                            return(
                                <h1>{user.uName}</h1>
                            )
                    }
                }
                </UserContext.Consumer>
                
            </footer>
        )
    }

}
export default Footer