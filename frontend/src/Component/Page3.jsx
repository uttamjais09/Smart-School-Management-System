import React from 'react';

const Page3 = () => {
  return (
    <div className="mt-2 w-full min-h-screen bg-black text-blue-200 flex gap-5 px-10 py-1 justify-center">
      <div className="w-1/3 h-1/2 bg-white rounded-md shadow-md p-4 text-center font-semibold">
        Calendar
        
      </div>
      <div className="w-1/3 h-1/2 bg-white rounded-md shadow-md p-4 text-center text-blue-500 font-bold">
       <h1 className='text-4xl'> Community Outreach</h1>
       <hr className='bg-yellow-500 h-1' />
        <p className='mt-15'>
          ParentSquare is our district's primary communication tool at The Cotati-Rohnert Park Unified School District. <br />
          <p className='m-10'>
Community members, without a currently enrolled student, can sign up to receive important district communications that may affect the greater community.  </p>This includes the Superintendent's monthly newsletter and certain emergency communications.<br />
<p className='mt-10'>
Your name and Email are required for account creation, however, only provide your phone number if you would like to receive notifications via text message
</p>
<div className='m-40'>
  <button className='border border-yellow-500 text-white p-2 bg-red-500'>Subscribe</button>
</div>

        </p>
      </div>
      <div className="w-1/3 h-1/2 bg-white rounded-md shadow-md p-4 text-center font-semibold">
        Parent Square
      </div>
    </div>
  );
};

export default Page3;