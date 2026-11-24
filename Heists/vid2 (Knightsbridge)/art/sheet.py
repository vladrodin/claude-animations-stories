import cv2, numpy as np, glob, sys
fs=sorted(glob.glob("img/*.jpg")); im=[]
for f in fs:
    a=cv2.resize(cv2.imread(f),(480,274)); n=f.split("/")[-1][:-4]
    L=cv2.imread(f"layout/{n}.jpg"); L=cv2.resize(L,(480,274)) if L is not None else np.zeros_like(a)
    cv2.putText(a,n,(6,18),0,0.55,(0,255,255),2); im.append(np.hstack([L,a]))
cv2.imwrite("plates_sheet.jpg", np.vstack(im)); print(len(fs))
