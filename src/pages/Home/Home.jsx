import React from 'react';
import Layout from '../../components/Layouts/Layout';
import Section1 from './Section1';
import  "../../styles/HomeStyle.css"; // Make sure the path matches where the CSS file is
import Section2 from '../Section2';
import Section3 from '../Section3';
import Section4 from '../Section4';
import Section5 from '../Section5';
import Section6 from '../Section6';
import Section7 from '../Section7';

const Home = () => {
  return (
    <Layout>
      <div className="container mt-5">
       <Section1 />
      </div>
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
    </Layout>
  );
};

export default Home;
