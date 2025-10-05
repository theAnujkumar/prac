import {useState} from 'react';

const App = () => {

  const[FormData , setFormData] = useState( { firstName : "" , lastName : "" ,city : "",
    country : "" , comments : false , candidates : false})
  
  function changeHandler (event) {

    const {name,value,checked,type} = event.target;

    setFormData(prevFormData => {
      return {
        ...prevFormData,
        [name] : type ==="checkbox" ? checked : value
      }
    });
  }


  return(
    <div className="flex flex-col items-center mt-2">
      <form>
        <label htmlFor='firstName'>First Name</label>
        <br/>
        <input
          type='text'
          placeholder='first name'
          id="firstName"
          onchange={changeHandler}
          name="firstName"
          value={FormData.firstName}
          className='outline'
        />

        <br/>
        <label htmlFor='lastName'>Last Name</label>
        <br/>
        <input
          type='text'
          placeholder='last Name'
          id='lastName'
          name='lastName'
          onchange={changeHandler}
          value={FormData.lastName}
          className='outline'
        />

        <br/>

        <label htmlFor='email'>Email</label>
        <br/>
        <input 
        type='email'
        name='email'
        id='email'
        placeholder='Email'
        value={FormData.email}
        onChange={FormData.email}
        className='outline'/>
      
        <br/>

        <label htmlFor="city">City</label>
        <br/>
        <input
          type='text'
          name='city'
          id='city'
          placeholder='enter city'
          onchange={changeHandler}
          value={FormData.city}
          className='outline'
          />


        <br/>
        <label htmlFor='country'>Country</label>
        <br/>
        <select 
          id='country'
          name='country'
          value={FormData.country}
          onChange={changeHandler}
          className='outline'
          >
            <option>India</option>
            <option>Canada</option>
            <option>Mexico</option>
            <option>United State</option>
          </select>

        <br/>
        
      <label htmlFor="streetAddress">Street Address</label>
      <br/>
      <input
      type="text"
      name="streetAddress"
      id="streetAddress"
      placeholder="B-25C"
      value={FormData.streetAddress}
      onChange={changeHandler}
      className="outline"
      />

      <br/>
      <label htmlFor="state">State / Province</label>
      <br/>
      <input
      type="text"
      name="state"
      id="state"
      placeholder="Bihar"
      value={FormData.state}
      onChange={changeHandler}
      className="outline"
      />

      <br/>
      <label htmlFor="postalCode">Postal Code</label>
      <br/>
      <input
      type="text"
      name="postalCode"
      id="postalCode"
      placeholder="110077"
      value={FormData.postalCode}
      onChange={changeHandler}
      className="outline"
      />

      <br/>
      <br/>

        <fieldset>
          
          <legend>By Email</legend>

          <div className='flex'>
            <input
              id='comments'
              name='comments'
              type='checkbox'
              checked={FormData.comments}
              onchange={changeHandler}
            />
            <div>
              <label htmlFor='comments'>Comments</label>
              <p>get notified me</p>
            </div>

          </div>

          <div className='flex'>
            <input
              name='candidates'
              id='candidates'
              type='checkbox'
              checked={FormData.candidates}
              onChange={changeHandler}/>

              <div>
                <label htmlFor='candidates'>candidates</label>
                <p>get notified for candidates</p>
              </div>
          </div>

          <div className='flex'>
            <input
              name='offers'
              id='offers'
              type='checkbox'
              checked={FormData.offers}
              onChange={changeHandler}/>
            <div>
              <label htmlFor='offers'>offers</label>
              <p>Get notified when a candidate accepts or rejects an offer.</p>
            </div>
          </div>
        </fieldset>

        <br/>
        <br/>

        <fieldset>
          <legend>Push notification</legend>
          <p>they are delivered by sms</p>

          <input
            type='radio'
            id='pushEverything'
            value="Everything"
            name='pushNotification'
          />
          <label htmlFor='pushEverything'>Everything</label>
          <br/>

          <input
            type='radio'
            id='pushEmail'
            name='pushNotification'
            value='same as email'
          />
          <label htmlFor='pushEmail'>same as email</label>

          <br/>
          <input
          type="radio"
          id="pushNothing"
          name="pushNotifications"
          value="No Push Notifications"
          onChange={changeHandler}
          />

          <label htmlFor="pushNothing">No Push Notifications</label>

        </fieldset>

        <button
        className="bg-blue-500 text-white font-bold rounded py-2 px-4">
        Save</button>

      </form>
    </div>
  );
}

export default App;

// id and html for should be same so that on click on text it will be check
// example in comments

/*
1.
changeHandler chalega

name = "pushNotifications" (sab radio buttons ka same name hota hai group banane ke liye)

value = "Same as email" (jo radio pe set hai)

type = "radio"

checked = true (kyunki wo select kiya gaya hai)

2. Function update karega state:
setFormData(prev => ({
  ...prev,
  pushNotifications: "Same as email"
}));

3. Kya fayda hota hai name same rakhne ka?

Radio group me ek time pe sirf ek select hota hai.

changeHandler se form me "pushNotifications" key ka value automatically 
change hota rahega jab user option badlega.
*/