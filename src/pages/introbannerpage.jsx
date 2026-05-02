import React from 'react'
import IntroBanner from '../components/introBanner/IntroBanner'
import SectionCoreWork from '../components/introBanner/sectioncorework/sectioncorework'
import Builderfirstalways from '../components/introBanner/builderfirstalways/Builderfirstalways'
import Fromenquirytokeys from '../components/introBanner/fromenquirytokeys/Fromenquirytokeys'
import Recentproject from '../components/introBanner/Recentproject/Recentproject'
import Letstalkbuild from '../components/Letstalkbuild/Letstalkbuild'
import Footer from '../components/footer/Footer'
function IntroBannerPage() {
  return (
    <div>
      <IntroBanner />
      <SectionCoreWork />
      <Builderfirstalways />
      <Fromenquirytokeys />
      <Recentproject />
      <Letstalkbuild/>
      <Footer/>
    </div>
  )
}

export default IntroBannerPage