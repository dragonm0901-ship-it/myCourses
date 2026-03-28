import { supabase } from './supabaseClient';
import { COURSES } from '../data/courseData';

/**
 * @typedef {Object} Course
 * @property {number} id
 * @property {string} title
 * ...
 */

export const dataService = {
  /**
   * Fetches all courses. Prefers Supabase 'courses' table if available.
   * @returns {Promise<Course[]>}
   */
  async getCourses() {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('id', { ascending: true });
      
      if (error || !data || data.length === 0) {
        return COURSES;
      }
      return data;
    } catch (e) {
      return COURSES;
    }
  },

  /**
   * Fetches a single course by ID.
   * @param {string|number} id 
   */
  async getCourseById(id) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error || !data) {
        return COURSES.find(c => c.id === Number(id)) || null;
      }
      return data;
    } catch (e) {
      return COURSES.find(c => c.id === Number(id)) || null;
    }
  },

  /**
   * Fetches lesson progress for a specific user and course.
   * @param {string} userId 
   * @param {number} courseId 
   */
  async getProgress(userId, courseId) {
    const { data, error } = await supabase
      .from('progress')
      .select('lesson_id, completed')
      .eq('user_id', userId)
      .eq('course_id', courseId);
    
    if (error) return [];
    return data;
  },

  /**
   * Updates lesson progress.
   * @param {string} userId 
   * @param {number} courseId 
   * @param {string} lessonId 
   * @param {boolean} completed 
   */
  async updateProgress(userId, courseId, lessonId, completed) {
    const { error } = await supabase
      .from('progress')
      .upsert({
        user_id: userId,
        course_id: courseId,
        lesson_id: lessonId,
        completed,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,course_id,lesson_id'
      });
    
    return { error };
  },

  /**
   * Fetches quiz results for a user and course.
   */
  async getQuizResults(userId, course_id) {
    const { data, error } = await supabase
      .from('quiz_results')
      .select('*')
      .eq('user_id', userId)
      .eq('course_id', course_id);
    
    if (error) return [];
    return data;
  },

  /**
   * Submits a quiz score.
   */
  async submitQuizScore(userId, courseId, lessonId, score, passed) {
    const { error } = await supabase
      .from('quiz_results')
      .upsert({
        user_id: userId,
        course_id: courseId,
        lesson_id: lessonId,
        score,
        passed,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,course_id,lesson_id'
      });
    
    return { error };
  },

  /**
   * Updates a user's profile in the public.profiles table.
   */
  async updateProfile(userId, updates) {
    const { error } = await supabase
      .from('profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId);
    
    return { error };
  }
};
