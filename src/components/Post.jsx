import React, { useState, useRef } from "react";
import "./Post.css";

const Post = ({ username, profile, image }) => {

    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);

    const inputRef = useRef(null);

    const handleLike = () => {
        setLiked(!liked);
    };

    const handleSave = () => {
        setSaved(!saved);
    };

    const handleComment = () => {
        inputRef.current.focus();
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

    const deleteComment = (index) => {
        const updatedComments = comments.filter((_, i) => i !== index);
        setComments(updatedComments);
    };

    const editComment = (index) => {
        setComment(comments[index].text);
        setEditingIndex(index);
        inputRef.current.focus();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (comment.trim() === "") return;

        if (editingIndex !== null) {

            const updatedComments = [...comments];
            updatedComments[editingIndex].text = comment;

            setComments(updatedComments);
            setEditingIndex(null);

        } else {

            const newComment = {
                name: username,
                text: comment,
                time: "Just now",
                liked: false,
            };

            setComments([...comments, newComment]);
        }

        setComment("");
    };

    return (

        <div className="postCard">

            {/* header */}
            <div className="postCard-header">
                <div className="profile-img">
                    <img src={profile} alt="profile" />
                </div>
                <p>{username}</p>
            </div>

            {/* image */}
            <div className="postCard-body">
                <img src={image} alt="post" />
            </div>

            {/* action buttons */}
            <div className="action-buttons">

                <div className="left">

                    <span onClick={handleLike} className="icon">
                        {liked
                            ? <i className="fa-solid fa-heart fa-lg" style={{ color: "red" }}></i>
                            : <i className="fa-regular fa-heart fa-lg"></i>}
                    </span>

                    <span className="icon" onClick={handleComment}>
                        <i className="fa-regular fa-message"></i>
                    </span>

                    <span className="icon">
                        <i className="fa-regular fa-paper-plane"></i>
                    </span>

                </div>

                <div className="right">

                    <span onClick={handleSave} className="icon">
                        {saved
                            ? <i className="fa-solid fa-bookmark"></i>
                            : <i className="fa-regular fa-bookmark"></i>}
                    </span>

                </div>

            </div>

            {/* comments list */}
            <div className="comment-section">

                {comments.length === 0 ? (
                    <p className="no-comment" style={{textAlign:"center"}}>No comments yet</p>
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

                                <p style={{ textAlign: "start", padding: "10px 0px" }}>{c.text}</p>

                                <div className="comment-actions">

                                    <span
                                        onClick={() => editComment(index)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        Edit
                                    </span>

                                    <span
                                        onClick={() => deleteComment(index)}
                                        style={{ cursor: "pointer", marginLeft: "10px" }}
                                    >
                                        Delete
                                    </span>
                                    <span>Reply</span>
                                    <span
                                        onClick={() => toggleLike(index)}
                                        style={{ cursor: "pointer", marginLeft: "10px" }}
                                    >
                                        {c.liked
                                            ? <i className="fa-solid fa-heart" style={{ color: "red" }}></i>
                                            : <i className="fa-regular fa-heart"></i>}
                                    </span>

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
                        ref={inputRef}
                    />
                </div>

                <div className="ri">
                    <button type="submit">
                        {editingIndex !== null ? "Update" : "Post"}
                    </button>
                </div>

            </form>

        </div>
    );
};

export default Post;