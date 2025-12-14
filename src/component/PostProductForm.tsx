import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X, Video, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/**
 * Magic World — PostProductForm (Dark Mystic Realm, B2)
 *
 * - Option A image tiles (floating glass)
 * - Improved state management (File + preview URL)
 * - Video preview + caption
 * - Validation & helpful toasts
 * - Prepares FormData for server upload (placeholder)
 */

type ImageFile = {
  file: File;
  url: string;
  id: string; // unique id for react keys
};

const MAX_IMAGE_MB = 10; // per image
const MAX_VIDEO_MB = 50;

export default function PostProductForm() {
  const { toast } = useToast();

  // Form fields
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  // Media
  const [images, setImages] = useState<ImageFile[]>([]);
  const [video, setVideo] = useState<{ file: File; url: string } | null>(null);
  const [videoCaption, setVideoCaption] = useState("");

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  // Generate a simple unique id
  const uid = () => Math.random().toString(36).slice(2, 9);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.url));
      if (video) URL.revokeObjectURL(video.url);
    };
  }, [images, video]);

  // ----------- Handlers -----------
  const handleImageFiles = (filesList: FileList | null) => {
    if (!filesList) return;

    const newFiles: ImageFile[] = [];
    for (let i = 0; i < filesList.length; i++) {
      const file = filesList[i];
      const mb = file.size / 1024 / 1024;
      if (mb > MAX_IMAGE_MB) {
        toast({
          title: "Image too large",
          description: Each image must be under ${ MAX_IMAGE_MB }MB.,
          variant: "destructive",
        });
      continue;
    }
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Only image files are allowed for photos.",
        variant: "destructive",
      });
      continue;
    }

    const url = URL.createObjectURL(file);
    newFiles.push({ file, url, id: uid() });
  }

  // Append to existing images (max 9)
  setImages((prev) => {
    const merged = [...prev, ...newFiles];
    if (merged.length > 9) {
      toast({
        title: "Too many images",
        description: "You can upload up to 9 images.",
        variant: "destructive",
      });
      return merged.slice(0, 9);
    }
    return merged;
  });

  // clear file input value so same file can be reselected if needed
  if (imageInputRef.current) imageInputRef.current.value = "";
};

const handleVideoFile = (filesList: FileList | null) => {
  if (!filesList || filesList.length === 0) return;
  const file = filesList[0];
  const mb = file.size / 1024 / 1024;
  if (mb > MAX_VIDEO_MB) {
    toast({
      title: "Video too large",
      description: Video must be under ${ MAX_VIDEO_MB }MB.,
      variant: "destructive",
      });
  return;
}
if (!file.type.startsWith("video/")) {
  toast({
    title: "Invalid file type",
    description: "Only video files are allowed.",
    variant: "destructive",
  });
  return;
}

// If a video exists, revoke its URL
if (video) URL.revokeObjectURL(video.url);

const url = URL.createObjectURL(file);
setVideo({ file, url });
if (videoInputRef.current) videoInputRef.current.value = "";
  };

const removeImage = (id: string) => {
  setImages((prev) => {
    const kept = prev.filter((img) => img.id !== id);
    const removed = prev.find((img) => img.id === id);
    if (removed) URL.revokeObjectURL(removed.url);
    return kept;
  });
};

const removeVideo = () => {
  if (video) {
    URL.revokeObjectURL(video.url);
    setVideo(null);
    setVideoCaption("");
  }
};

// Validate before submit
const validateForm = () => {
  if (!title.trim()) {
    toast({ title: "Missing title", description: "Please enter a product title.", variant: "destructive" });
    return false;
  }
  if (!category) {
    toast({ title: "Missing category", description: "Please select a category.", variant: "destructive" });
    return false;
  }
  if (!price.trim()) {
    toast({ title: "Missing price", description: "Please enter a price.", variant: "destructive" });
    return false;
  }
  // optional: ensure at least 1 image or video
  if (images.length === 0 && !video) {
    toast({ title: "No media", description: "Add at least one photo or a short video.", variant: "destructive" });
    return false;
  }
  return true;
};

// Submit: prepares FormData and shows placeholder upload flow
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (isSubmitting) return;
  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    // Prepare payload (FormData)
    const form = new FormData();
    form.append("title", title);
    form.append("category", category!);
    form.append("price", price);
    form.append("location", location);
    form.append("description", description);

    // Append images
    images.forEach((img, i) => {
      // Use images[] so backend can accept multiple
      form.append("images[]", img.file, image_${ i }_${ img.file.name });
    });

    // Append video if present
    if (video) {
      form.append("video", video.file, video.file.name);
      if (videoCaption) form.append("video_caption", videoCaption);
    }

    // TODO: Replace the following placeholder with your real upload flow:
    // - Upload media to Supabase Storage, S3, or your backend
    // - Insert product record into your DB with returned media URLs
    // Example (pseudo):
    // await api.uploadProduct(form);

    // Simulate network delay for UX
    await new Promise((res) => setTimeout(res, 900));

    toast({
      title: "Product Posted",
      description: "Your listing is live on Magic World.",
    });

    // Reset form
    setTitle("");
    setCategory(null);
    setPrice("");
    setLocation("");
    setDescription("");
    images.forEach((img) => URL.revokeObjectURL(img.url));
    setImages([]);
    removeVideo();
  } catch (err) {
    console.error("Post product error:", err);
    toast({
      title: "Upload failed",
      description: "Something went wrong while posting your product. Try again.",
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
};

// ----------- Render -----------
return (
  <Card className="w-full max-w-3xl mx-auto bg-[#07060a] border border-white/6 rounded-2xl shadow-2xl overflow-hidden">
    <CardHeader>
      <CardTitle className="text-2xl font-extrabold text-gold-400 text-center py-4">Post an item — Magic World</CardTitle>
    </CardHeader>

    <CardContent className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Title */}
        <div>
          <Label htmlFor="title" className="text-white/90">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="eg. Handmade Leather Wallet — Like new"
            className="mt-2 bg-[#0b0b0f] border border-white/8 text-white placeholder-white/40"
            required
          />
        </div>

        {/* Category + Price + Location */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-white/90">Category</Label>
            <Select value={category ?? ""} onValueChange={(v) => setCategory(v || null)} className="mt-2">
              <SelectTrigger className="bg-[#0b0b0f] text-white border-white/8">
                <SelectValue placeholder="Choose category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="food">🍎 Food</SelectItem>
                <SelectItem value="items">📱 Items</SelectItem>
                <SelectItem value="services">🔧 Services</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white/90">Price</Label>
            <Input
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$0.00"
              className="mt-2 bg-[#0b0b0f] border border-white/8 text-white"
              required
            />
          </div>

          <div>
            <Label className="text-white/90">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, Area"
              className="mt-2 bg-[#0b0b0f] border border-white/8 text-white"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <Label className="text-white/90">Description</Label>
          <Textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe condition, size, delivery options..."
            className="mt-2 bg-[#0b0b0f] border border-white/8 text-white placeholder-white/40"
            required
          />
        </div>

        {/* Photos Upload (Option A: Floating Glass Tiles) */}
        <div>
          <Label className="text-white/90">Photos</Label>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Upload Area */}
            <div className="flex items-center justify-center rounded-lg p-6 border-2 border-dashed border-white/6 bg-gradient-to-b from-[#08080b] to-[#050506]">
              <div className="text-center">
                <Upload className="mx-auto w-8 h-8 text-gold-300" />
                <p className="text-white/60 mt-2">Upload up to 9 photos</p>

                <input
                  ref={imageInputRef}
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageFiles(e.target.files)}
                  className="hidden"
                />
                <label htmlFor="image-upload" className="mt-3 inline-block">
                  <Button variant="outline" className="border-white/10 text-white">
                    Choose Photos
                  </Button>
                </label>
              </div>
            </div>

            {/* Preview Tiles */}
            <div className="col-span-2 grid grid-cols-3 gap-3">
              {images.length === 0 ? (
                // Placeholder tiles
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-28 rounded-lg bg-gradient-to-b from-[#060607] to-[#0a0a0d] border border-white/6 flex items-center justify-center text-white/20">
                    <span>Preview</span>
                  </div>
                ))
              ) : (
                images.map((img) => (
                  <div key={img.id} className="relative group h-28 rounded-lg overflow-hidden shadow-inner border border-white/6">
                    <img src={img.url} alt="upload" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-start justify-end p-2">
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        aria-label="Remove image"
                        className="bg-black/60 hover:bg-black/70 p-1 rounded-full text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Video Upload */}
        <div>
          <Label className="text-white/90">Product Video (Optional)</Label>
          <div className="mt-3 rounded-lg p-4 border border-white/6 bg-[#060608]">
            <div className="flex items-center gap-3">
              <Video className="w-6 h-6 text-gold-300" />
              <p className="text-white/70">Add a short video (max {MAX_VIDEO_MB}MB)</p>

              <input
                ref={videoInputRef}
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={(e) => handleVideoFile(e.target.files)}
                className="hidden"
              />
              <label htmlFor="video-upload">
                <Button variant="outline" className="ml-auto border-white/10 text-white">
                  Choose Video
                </Button>
              </label>
            </div>

            {video && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="relative overflow-hidden rounded-lg">
                  <video src={video.url} controls className="w-full h-36 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={removeVideo}
                    className="absolute top-2 right-2 bg-black/60 p-1 rounded-full text-white"
                    aria-label="Remove video"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="video-caption" className="text-white/90">Video Caption</Label>
                  <Input
                    id="video-caption"
                    value={videoCaption}
                    onChange={(e) => setVideoCaption(e.target.value)}
                    placeholder="Short caption about the video..."
                    className="mt-2 bg-[#0b0b0f] border border-white/8 text-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-3">
          <Button type="submit" className="w-full bg-gradient-to-r from-[#b8860b] to-[#8a6b12] text-black font-semibold" disabled={isSubmitting}>
            {isSubmitting ? "Posting..." : "Post Product"}
          </Button>
        </div>
      </form>
    </CardContent>
  </Card>
);
}