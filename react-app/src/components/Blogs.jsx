import MapIteration from "./MapInReact";
import {text_color} from "./Blogs.module.css";

export default function Blogs () {
    let blogs = [
        {title : 'title-1', content : 'content-1'},
        {title : 'title-2', content : 'content-2'},
        {title : 'title-3', content : 'content-3'},
        {title : 'title-4', content : 'content-4'}
    ];

    return(
        <div className = {text_color}>
            {blogs.map(blog => <MapIteration title={blog.title} content={blog.content}/>)}
        </div>
    )
}