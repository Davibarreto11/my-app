import React from "react";
import Banner from "./components/banner";
import Navigation from "./components/navigation";
import MainContent from "./components/main-content";
import Complementary from "./components/complementary";
import Search from "./components/search";
import Form from "./components/form";
import WidgetExamples from "./components/widget-examples";
import Footer from "./components/footer";

const App = () => {
  return (
    <div role="application" className="space-y-8">
      <Banner />
      <Navigation />
      <MainContent />
      <Complementary />
      <Search />
      <Form />
      <WidgetExamples />
      <Footer />
    </div>
  );
};

export default App;
