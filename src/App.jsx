import './App.css';
import { Button } from './components/ui/button';

function App() {
	return (
		<>
			<section id='spacer'>
				<h1 class='text-3xl text-red-400 font-bold underline'>Hello world!</h1>
				<Button variant='outline'>click me</Button>
			</section>
		</>
	);
}

export default App;
