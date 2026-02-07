import { MessageSquare } from 'lucide-react';

export default function RecentComments({ logs }) {
    // Filter logs with comments and take the last 5
    const comments = logs
        .filter(log => log.comment && log.comment.trim() !== '')
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 5);

    return (
        <div className="comments-container">
            <h3>最新のコメント</h3>
            {comments.length === 0 ? (
                <p className="no-comments">コメントはまだありません。</p>
            ) : (
                <ul className="comments-list">
                    {comments.map(log => (
                        <li key={log.id} className="comment-item">
                            <div className="comment-header">
                                <span className="comment-user">{log.user}</span>
                                <span className="comment-date">{new Date(log.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <p className="comment-text"><MessageSquare size={14} style={{ display: 'inline', marginRight: '5px' }} />{log.comment}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
