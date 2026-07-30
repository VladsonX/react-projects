import Main from './components/Main';
import Menu from './components/Menu';

function App() {
  return (
    <div className="grid grid-cols-[2fr_8fr]">
      {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
      <Menu />
      <Main></Main>
    </div>
  );
}

export default App;
