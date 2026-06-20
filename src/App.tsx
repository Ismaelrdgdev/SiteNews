import { useEffect, useState } from "react";
import { Article } from "./components/Article/Article";
import { Header } from "./components/Header/Header";
import axios from "axios";

interface News {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  news_site: string;
  url: string;
}

function App() {
//hook de estado
  const [news, setNews] = useState([] as News[]);
  
  useEffect( () => {
    async function carregandoNoticia(){
      const response = await axios.get("https://api.spaceflightnewsapi.net/v4/articles")
      const noticiasNovas = response.data.results;

      console.log(noticiasNovas);

      //joga dentro da array
      setNews(noticiasNovas)
      
    }
    carregandoNoticia()
  }, [])


  return (
    <>
    <Header/>

    <section id="articles">
    {news.map((article)=>{

      return(
      <Article 
      key={article.id}
      link={article.url}
      title={article.title} 
      provider={article.news_site}   
      description={article.summary}
      thumbnail={article.image_url} 
      />
      )
    })}

    </section>
    </>
  );
}

export default App;
