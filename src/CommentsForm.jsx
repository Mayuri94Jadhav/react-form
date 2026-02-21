
import {useState} from "react" ;
export default function CommentsForm({ addNewComment }) {   // received props
    let [formData , setFormData] = useState ({
        username: "",         // initalize form data
        remark : "",
        rating : 5
    })

    let handleInputChange = (event) =>{
        setFormData((currData) => {
            return{ ...currData ,[event.target.name]: event.target.value};
        })
    }

    let handleSubmit = (event) => {
        console.log (formData);
        addNewComment(formData);   // invoke
        event.preventDefault ();
        setFormData({          // to reset formdata
        username: "",
        remark : "",
        rating : 5
    });
        };

    return (
        <div>
            <h4> Give a comment!!</h4>
            <form onSubmit={ handleSubmit}> 
                <label htmlFor = "username">Username: </label>
                <input 
                placeholder = "username" 
                type = "text" 
                value = {formData.username}  
                onChange={ handleInputChange}
                id="username"
                name="username"  // give same as object name

                />
                <br></br><br></br>


                <label htmlFor="remark">remark : </label>
                <textarea  
                value={formData.remark} 
                placeholder = "add few remark"  
                onChange={ handleInputChange}
                id="remark"
                name = "remark"
                > 
                </textarea>
                <br></br><br></br>

                 <label htmlFor="rating">rating: </label>
                <input placeholder = "rating" 
                type ="number" 
                min={1} 
                max={5} 
                value = {formData.rating}
                onChange={ handleInputChange}
                id="rating"
                name= "rating"
                />
                 <br></br><br></br>
                 <button>Add Comment</button>
            </form>
            </div>

    )

}