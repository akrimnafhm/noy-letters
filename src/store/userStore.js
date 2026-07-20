import { create } from "zustand";

import { persist } from "zustand/middleware";


const emptyDraft = {

  nickname: "",

  firstThought: "",

  letter: "",

};


const useUserStore = create(

  persist(

    (set, get) => ({

      user: null,


      nickname: "",

      firstThought: "",

      letter: "",


      drafts: {},


      setUser: (userData) => {

        const currentUser = get().user;


        // Simpan draft user sebelumnya
        if (currentUser?.email) {

          const currentDraft = {

            nickname: get().nickname,

            firstThought: get().firstThought,

            letter: "",

          };


          set((state) => ({

            drafts: {

              ...state.drafts,

              [currentUser.email]: currentDraft,

            },

          }));

        }


        // Ambil draft user baru
        const savedDraft =

          userData?.email

            ? get().drafts[userData.email] || emptyDraft

            : emptyDraft;


        set({

          user: userData,

          nickname: savedDraft.nickname,

          firstThought: savedDraft.firstThought,

          letter: savedDraft.letter,

        });

      },


      // LOGOUT
      logout: () => {

        set({

          user: null,

          nickname: "",

          firstThought: "",

          letter: "",

        });

      },


      updateNickname: (nickname) => {

        set({ nickname });


        const user = get().user;


        if (user?.email) {

          set((state) => ({

            drafts: {

              ...state.drafts,


              [user.email]: {

                ...state.drafts[user.email],


                nickname,

              },

            },

          }));

        }

      },


      updateFirstThought: (firstThought) => {

        set({ firstThought });


        const user = get().user;


        if (user?.email) {

          set((state) => ({

            drafts: {

              ...state.drafts,


              [user.email]: {

                ...state.drafts[user.email],


                firstThought,

              },

            },

          }));

        }

      },


      updateLetter: (letter) => {

        set({ letter });


        const user = get().user;


        if (user?.email) {

          set((state) => ({

            drafts: {

              ...state.drafts,


              [user.email]: {

                ...state.drafts[user.email],


                letter,

              },

            },

          }));

        }

      },


      clearAll: () => {

        const user = get().user;


        if (user?.email) {

          set((state) => {

            const updatedDrafts = {

              ...state.drafts,

            };


            delete updatedDrafts[user.email];


            return {

              drafts: updatedDrafts,

              nickname: "",

              firstThought: "",

              letter: "",

            };

          });


          return;

        }


        set(emptyDraft);

      },


    }),


    {

      name: "noy-letters-storage",

    }

  )

);


export default useUserStore;