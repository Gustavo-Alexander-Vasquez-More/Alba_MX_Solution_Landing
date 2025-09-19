import React from 'react'
import Layout from '../layouts/layout'
import Hero from '../components/Hero'
import ProjectShowCase from '../components/ProjectShowCase'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import Contact from '../components/Contact'
export default function index() {
  return (
    <Layout>
      <Hero />
      <ProjectShowCase />
      <Services />
      <WhyChooseUs />
      <Contact />
    </Layout>
  )
}
