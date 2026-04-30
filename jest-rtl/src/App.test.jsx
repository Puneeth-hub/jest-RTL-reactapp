import { render, screen, fireEvent } from '@testing-library/react'; 
import App from './App'; 


describe('Counter App', () => {
    test('renders initial count as 0', () => {
        render(<App/>); 
        expect(screen.getByText(/Counter : 0/i)).toBeInTheDocument();
    })  

    test('increment count on click', () => {
        render(<App/>); 
        const incrementButton = screen.getByText("Incrase"); 
        fireEvent.click(incrementButton); 
        expect(screen.getByText(/Counter : 1/i)).toBeInTheDocument();
    })  
    test('decrement count on click', () => {
        render(<App/>); 
        const decrementButton = screen.getByText("DeIncrase"); 
        fireEvent.click(decrementButton); 
        expect(screen.getByText(/Counter : -1/i)).toBeInTheDocument();
    })
    test('reset count on click', () => {
        render(<App/>); 
        const incrementButton = screen.getByText("Incrase"); 
        const resetButton = screen.getByText("Resets"); 
        fireEvent.click(incrementButton)
    })

})