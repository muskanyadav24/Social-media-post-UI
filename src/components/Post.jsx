import React, { useState } from "react";
import profile from "../assets/images/face.jpg";
import "./Post.css";

const Post = () => {

    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    const handleLike = () => {
        setLiked(!liked);
    };

    const handleSave = () => {
        setSaved(!saved);
    };

    const toggleLike = (index) => {
        const updatedComments = comments.map((c, i) => {
            if (i === index) {
                return { ...c, liked: !c.liked };
            }
            return c;
        });

        setComments(updatedComments);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (comment.trim() === "") return;

        const newComment = {
            name: "miku_24_",
            text: comment,
            time: "Just now",
            liked: false,
        };

        setComments([...comments, newComment]);
        setComment("");
    };

    return (
        <div className="postCard">

            {/* header */}
            <div className="postCard-header">
                <div className="profile-img">
                    <img src={profile} alt="profile" />
                </div>
                <p>miku_24_</p>
            </div>

            {/* image */}
            <div className="postCard-body">
                <img src="https://i.pinimg.com/736x/e4/fc/0d/e4fc0d63379803a6c9fc0c5d402b88a2.jpg" alt="" />
            </div>

            {/* action buttons */}
            <div className="action-buttons">

                <div className="left">

                    <span onClick={handleLike} className="icon">
                        {liked ? <i className="fa-solid fa-heart fa-lg" style={{ color: "rgba(247, 37, 37, 1)" }}></i> : <i className="fa-regular fa-heart fa-lg"></i>}
                        {/* {liked ? "❤️" : "♡"} */}
                    </span>

                    <span className="icon"><i className="fa-regular fa-message fa-sm"></i></span>
                    <span className="icon"><i className="fa-regular fa-paper-plane fa-sm"></i></span>

                </div>

                <div className="right">

                    <span onClick={handleSave} className="icon">
                        {saved ? <i className="fa-solid fa-bookmark fa-sm"></i> : <i className="fa-regular fa-bookmark fa-sm"></i>}
                        {/* {saved ? "🔖" : "📑"} */}
                    </span>

                </div>

            </div>

            {/* comments list */}
            <div className="comment-section">

                {comments.length === 0 ? (
                    <p className="no-comment">No comments yet</p>
                ) : (
                    comments.map((c, index) => (
                        <div className="comment-card" key={index}>

                            <div className="comment-profile">
                                <img src={profile} alt="" />
                            </div>

                            <div className="comment-content">

                                <div className="comment-header">
                                    <span className="username">{c.name}</span>
                                    <span className="time">{c.time}</span>
                                </div>

                                <p>{c.text}</p>

                                <div className="comment-actions">
                                    <span>Reply</span>
                                    <span onClick={() => toggleLike(index)} style={{ cursor: "pointer" }}>
                                        {c.liked
                                            ? <i className="fa-solid fa-heart fa-lg" style={{ color: "rgba(247,37,37,1)" }}></i>
                                            : <i className="fa-regular fa-heart fa-lg"></i>
                                        }
                                    </span>

                                    {/* <span>Reply</span> */}
                                </div>

                            </div>

                        </div>
                    ))
                )}

            </div>

            {/* add comment */}
            <form className="comments" onSubmit={handleSubmit}>

                <div className="le">
                    <input
                        type="text"
                        placeholder="Add a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </div>

                <div className="ri">
                    <button type="submit">Post</button>
                </div>

            </form>

        </div>
    );
};

export default Post;