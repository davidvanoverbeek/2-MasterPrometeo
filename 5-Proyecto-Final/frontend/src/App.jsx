import "./index.css"
import Layout from "./components/Layout";

const App = () => {
  return (
    <Layout>
      <h1 className="text-lg">Hola</h1>
      <h2 className="text-md">Adios</h2>
      <p className="text-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
        aspernatur corporis facere voluptate perspiciatis odio nesciunt dicta
        nemo laboriosam quam praesentium mollitia, vitae veritatis sequi
        cupiditate necessitatibus consequuntur fugit ducimus!
      </p>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr22E5G6xYe5wpcBrjcRi6KEIRl6UgjNuI4sN-WpremTyINqKUNhDGt0gu8bIff7Goeu7rjO3-wJMNRAGAJkWYzcepkkbKgOWMCILVx8yEag&s=10" 
        alt="Hashbullah" 
        className="rounded" 
      />
    </Layout>
  );
};

export default App;
