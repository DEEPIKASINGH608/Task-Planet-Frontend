import { motion } from 'framer-motion';
import PostCard from './PostCard';


const Feed = ({ posts }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </motion.div>
  );
};

