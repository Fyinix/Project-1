import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Image, Trash2, Loader2, UploadCloud, Eye } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const slugify = (text) =>
  text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');

const AdminPostEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [status, setStatus] = useState('draft');
  
  const [loading, setLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [autosaveStatus, setAutosaveStatus] = useState('Saved');
  
  const autosaveTimeout = useRef(null);

  useEffect(() => {
    if (isEditing) {
      setLoading(true);
      const fetchPost = async () => {
        const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
        if (error) {
          toast({ title: 'Error fetching post', description: error.message, variant: 'destructive' });
          navigate('/admin/posts');
        } else {
          setTitle(data.title);
          setSlug(data.slug);
          setContent(data.content);
          setCoverImageUrl(data.cover_image_url);
          setMetaDescription(data.meta_description);
          setStatus(data.status);
        }
        setLoading(false);
      };
      fetchPost();
    }
  }, [id, isEditing, navigate, toast]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setSlug(slugify(e.target.value));
    triggerAutosave();
  };

  const handleSlugChange = (e) => {
    setSlug(slugify(e.target.value));
    triggerAutosave();
  };
  
  const handleContentChange = (value) => {
    setContent(value);
    triggerAutosave();
  };

  const handleMetaDescriptionChange = (e) => {
    setMetaDescription(e.target.value);
    triggerAutosave();
  };

  const triggerAutosave = () => {
    setAutosaveStatus('Saving...');
    if (autosaveTimeout.current) {
      clearTimeout(autosaveTimeout.current);
    }
    autosaveTimeout.current = setTimeout(() => {
      handleSave('draft', true);
    }, 2000);
  };

  const handleSave = async (newStatus, isAutosave = false) => {
    if (!title || !user) {
      if(!isAutosave) toast({ title: 'Title is required.', variant: 'destructive' });
      return;
    }
    setLoading(!isAutosave);

    const postData = {
      title,
      slug,
      content,
      cover_image_url: coverImageUrl,
      meta_description: metaDescription,
      status: newStatus,
      author_id: user.id,
      updated_at: new Date().toISOString(),
    };

    let response;
    if (isEditing || id) {
      response = await supabase.from('posts').update(postData).eq('id', id || postData.id).select().single();
    } else {
      response = await supabase.from('posts').insert(postData).select().single();
    }
    
    setLoading(false);
    
    if (response.error) {
      if(!isAutosave) toast({ title: 'Error saving post', description: response.error.message, variant: 'destructive' });
      setAutosaveStatus('Error');
    } else {
      if (!isEditing && response.data) {
        navigate(`/admin/posts/edit/${response.data.id}`, { replace: true });
      }
      if(!isAutosave) {
        toast({ title: `Post ${newStatus === 'published' ? 'published' : 'saved'} successfully!` });
      }
      setAutosaveStatus('Saved');
    }
  };
  
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage.from('media').upload(fileName, file);

    if (error) {
      toast({ title: 'Image upload failed', description: error.message, variant: 'destructive' });
    } else {
      const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(fileName);
      setCoverImageUrl(publicUrl);
      toast({ title: 'Image uploaded successfully!' });
      triggerAutosave();
    }
    setIsUploading(false);
  };


  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline','strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

  if(loading && isEditing) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="w-16 h-16 text-red-500 animate-spin" /></div>
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">{isEditing ? 'Edit Post' : 'Create New Post'}</h1>
        <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">{autosaveStatus}</span>
            {isEditing && (
              <a href={`/blog/${slug}`} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="text-white border-slate-600 hover:bg-slate-700 hover:text-white">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </a>
            )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/70 p-6 rounded-xl">
             <Label htmlFor="title" className="text-lg font-bold text-white">Title</Label>
             <Input id="title" placeholder="Your amazing post title" value={title} onChange={handleTitleChange} className="mt-2 text-xl p-4 bg-slate-700/50 border-slate-600 text-white h-auto"/>
          </div>
          <div className="bg-slate-800/70 p-6 rounded-xl">
             <Label className="text-lg font-bold text-white">Content</Label>
             <ReactQuill theme="snow" value={content} onChange={handleContentChange} modules={modules} className="mt-2"/>
          </div>
          <div className="bg-slate-800/70 p-6 rounded-xl">
             <Label htmlFor="meta-description" className="text-lg font-bold text-white">SEO Meta Description</Label>
             <Textarea id="meta-description" placeholder="A short, catchy description for search engines (160 characters)." value={metaDescription} onChange={handleMetaDescriptionChange} className="mt-2 bg-slate-700/50 border-slate-600 text-white" />
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-slate-800/70 p-6 rounded-xl space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-slate-700 pb-2">Publish</h2>
            <div className="space-y-2">
                <Label htmlFor="slug" className="text-white/80">Post Slug</Label>
                <Input id="slug" placeholder="your-post-slug" value={slug} onChange={handleSlugChange} className="bg-slate-700/50 border-slate-600 text-white"/>
            </div>
            <Button onClick={() => handleSave('draft')} disabled={loading} className="w-full bg-slate-600 hover:bg-slate-500 font-bold">
              <Save className="w-4 h-4 mr-2" />
              {loading ? <Loader2 className="animate-spin"/> : 'Save Draft'}
            </Button>
            <Button onClick={() => handleSave('published')} disabled={loading} className="w-full btn-primary font-bold">
              {loading ? <Loader2 className="animate-spin"/> : 'Publish Post'}
            </Button>
          </div>

          <div className="bg-slate-800/70 p-6 rounded-xl space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-slate-700 pb-2">Featured Image</h2>
            {coverImageUrl ? (
                <div className="relative">
                    <img-replace src={coverImageUrl} alt="Featured" className="w-full h-40 object-cover rounded-lg" />
                    <Button onClick={() => setCoverImageUrl('')} variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8"><Trash2 className="h-4 w-4"/></Button>
                </div>
            ) : (
             <div className="w-full h-40 rounded-lg bg-slate-700/50 border-2 border-dashed border-slate-600 flex items-center justify-center">
                 <Label htmlFor="image-upload" className="cursor-pointer text-center">
                    {isUploading ? <Loader2 className="w-8 h-8 animate-spin text-red-500 mx-auto" /> : <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2"/>}
                    <span className="text-sm text-slate-400">Click to upload</span>
                 </Label>
                 <Input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={isUploading}/>
             </div>
            )}
          </div>
        </div>
      </div>

    </motion.div>
  );
};

export default AdminPostEditor;