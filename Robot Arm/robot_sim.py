
# -*- coding: utf-8 -*-
"""
6 Eksen Robot Kol Kontrol ve Simülasyon (VS Code için animasyon)
- Iteratif ters kinematik
- Matplotlib 3D animasyon
"""

import math
import time
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

SIMULATION = True

DH_PARAMS = [
    (0.0, math.radians(90), 0.12, 0.0),
    (0.25, 0.0, 0.0, 0.0),
    (0.25, 0.0, 0.0, 0.0),
    (0.0, math.radians(90), 0.0, 0.0),
    (0.0, -math.radians(90), 0.08, 0.0),
    (0.0, 0.0, 0.06, 0.0),
]
Q_HOME = np.array([0, -0.3, 0.6, 0, 0, 0], dtype=float)

JOINT_LIMITS = [
    (-math.pi, math.pi),
    (-math.pi/2, math.pi/2),
    (-math.pi/2, math.pi/2),
    (-math.pi, math.pi),
    (-math.pi*0.9, math.pi*0.9),
    (-math.pi, math.pi),
]

# ------------------- Kinematik -------------------

def dh_transform(a, alpha, d, theta):
    ca, sa = math.cos(alpha), math.sin(alpha)
    ct, st = math.cos(theta), math.sin(theta)
    return np.array([
        [ct, -st*ca, st*sa, a*ct],
        [st, ct*ca, -ct*sa, a*st],
        [0, sa, ca, d],
        [0, 0, 0, 1],
    ])

class ArmModel:
    def __init__(self, dh_params):
        self.dh = dh_params

    def fk(self, q):
        T = np.eye(4)
        for i, (a, alpha, d, th0) in enumerate(self.dh):
            T = T @ dh_transform(a, alpha, d, q[i]+th0)
        return T

    def jacobian_numeric(self, q, eps=1e-6):
        T = self.fk(q)
        p0 = T[:3,3]
        R0 = T[:3,:3]
        J = np.zeros((6,6))
        for i in range(6):
            dq = q.copy(); dq[i] += eps
            Ti = self.fk(dq)
            pi = Ti[:3,3]; Ri = Ti[:3,:3]
            dp = (pi - p0)/eps
            dR = (Ri - R0)/eps
            wx = dR[2,1]; wy = dR[0,2]; wz = dR[1,0]
            J[:,i] = np.hstack([dp,[wx,wy,wz]])
        return J

# ------------------- Robot Kol -------------------

class SixDOFArm:
    def __init__(self):
        self.model = ArmModel(DH_PARAMS)
        self.q = Q_HOME.copy()

    def clamp_to_limits(self, q):
        qq = q.copy()
        for i,(lo,hi) in enumerate(JOINT_LIMITS): qq[i] = max(lo,min(hi,qq[i]))
        return qq

    def cartesian_nudge(self, v6, dt=0.05):
        J = self.model.jacobian_numeric(self.q)
        lam = 1e-3
        dq = J.T @ np.linalg.inv(J @ J.T + lam*np.eye(6)) @ v6 * dt
        self.q = self.clamp_to_limits(self.q + dq)

    def goto_cartesian(self, x, y, z, roll=0, pitch=0, yaw=0, steps=50):
        positions = []
        for _ in range(steps):
            T = self.model.fk(self.q)
            pos_err = np.array([x,y,z]) - T[:3,3]
            ang_err = np.array([roll,pitch,yaw])
            v6 = np.hstack([pos_err, ang_err])
            self.cartesian_nudge(v6, dt=0.05)
            positions.append(self.get_joint_positions())
        return positions

    def get_joint_positions(self):
        points = [np.array([0,0,0])]
        T = np.eye(4)
        for i,(a,alpha,d,th0) in enumerate(DH_PARAMS):
            T = T @ dh_transform(a,alpha,d,self.q[i]+th0)
            points.append(T[:3,3].copy())
        return points

# ------------------- VS Code Animasyon -------------------

def animate_robot(arm, positions):
    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')
    ax.set_xlim(-0.5,0.5); ax.set_ylim(-0.5,0.5); ax.set_zlim(0,0.6)
    ax.set_xlabel('X'); ax.set_ylabel('Y'); ax.set_zlabel('Z')
    line, = ax.plot([],[],[],'-o',linewidth=3,markersize=6)

    def update(frame):
        pts = np.array(positions[frame])
        line.set_data(pts[:,0], pts[:,1])
        line.set_3d_properties(pts[:,2])
        return line,

    ani = FuncAnimation(fig, update, frames=len(positions), interval=100, blit=True)
    plt.show()

# ------------------- Demo -------------------

def main():
    arm = SixDOFArm()
    positions = arm.goto_cartesian(0.3,0.0,0.2, roll=0, pitch=0, yaw=0.3, steps=60)
    animate_robot(arm, positions)

if __name__ == '__main__':
    main()
