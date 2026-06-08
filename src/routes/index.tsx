import { createFileRoute, Link } from '@tanstack/react-router'
import HomePage from '../pages/HomePage'

export const Route = createFileRoute('/')({
    component: RouteComponent,


})

function RouteComponent() {

    return (
        <HomePage></HomePage>
    )
    return (
        <div>
            <h1>Hello Home</h1>
            <Link className='decoration-2 hover:underline' to="/help">Go To Help</Link>
        </div>
    )
}

