import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function StoriesList() {
    const [stories, setStories] = useState([]);

    useEffect(() => {
        fetch("/api/stories/all_stories") // Adjust endpoint as per your backend
            .then((res) => res.json())
            .then((data) => setStories(data));
    }, []);

    return (
        <div className="story-game">
            <h2 className="">All Magical Stories</h2>
            <ul className="story-list">
                {stories.map((story) => (
                    <div className="my-4 p-2">
                        <div
                            key={story.id}
                            className="story-card d-flex justify-content-between align-items-center"
                        >
                            <h3>{story.title}</h3>
                            <div className="d-flex justify-content-end gap-5">
                                <span>
                                    <b>Created:</b>{" "}
                                    {new Date(
                                        story.created_at
                                    ).toLocaleString()}
                                </span>
                                <Link to={`/story/${story.id}`} className="play-story-btn">
                                    <span >Play Story</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </ul>
        </div>
    );
}
