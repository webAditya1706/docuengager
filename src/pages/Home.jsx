import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Json_Portal_GetClientListByEmail_Redux } from '../redux/ak_api_helper';

function Home() {
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(Json_Portal_GetClientListByEmail_Redux());
  },[]);

  return (
    <div>
      <h1>Home Page</h1>
    </div>
  )
}

export default Home
