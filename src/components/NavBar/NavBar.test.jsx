import { vi, describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import userEvent from '@testing-library/user-event';
import routes from '../../routes';

// Mocks the page modules
vi.mock("../HomePage/Home", () => ({
    default: () => <div>Mocked Home</div>
}));

vi.mock("../ShopPage/Shop", () => ({
    default: () => <div>Mocked Shop</div>
}));

vi.mock("../CartPage/Cart", () => ({
    default: () => <div>Mocked Cart</div>
}));

// Create memory router for testing
const router = createMemoryRouter(routes);

// Test NavBar navigation
describe('NavBar component', () => {
    test('renders Home page by default', () => {
        render(<RouterProvider router={router} />);
        
        expect(screen.getByText("Mocked Home")).toBeInTheDocument();
    });

    test('renders Shop page when Shop link clicked', async () => {
        render(<RouterProvider router={router} />);

        const user = userEvent.setup();
        const shopLink = screen.getByText("Shop");
        await user.click(shopLink);

        expect(screen.getByText("Mocked Shop")).toBeInTheDocument();
    });

    test('renders Cart page when Cart link clicked', async () => {
        render(<RouterProvider router={router} />);

        const user = userEvent.setup();
        const cartLink = screen.getByText("Cart");
        await user.click(cartLink);
        
        expect(screen.getByText("Mocked Cart")).toBeInTheDocument();
    });

    test('renders Home page when Home link clicked', async () => {
        render(<RouterProvider router={router} />);

        const user = userEvent.setup();
        const cartLink = screen.getByText("Cart");
        const homeLink = screen.getByText("Home");
        await user.click(cartLink);
        await user.click(homeLink);
        
        expect(screen.getByText("Mocked Home")).toBeInTheDocument();
    });
});
