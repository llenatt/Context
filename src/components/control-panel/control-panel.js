import { useContext } from 'react';
import { AppContext} from '../../context/context'
import { Button } from '../button/button';
import { Search, Sorting } from './components';
import styles from './control-panel.module.css';



export const ControlPanel = () => {
	const { onTodoAdd } = useContext(AppContext);
	console.log(onTodoAdd)
	return (
		<div className={styles.controlPanel}>
			<Search />
			<Sorting />
			<Button onClick={onTodoAdd}>✚</Button>
		</div>
	);
};