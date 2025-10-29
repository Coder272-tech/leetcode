import {
    Component
} from '@angular/core';
import {
    CommonModule
} from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './app.html',
    styleUrls: ['./app.css']
})
export class App {
    houses: number[] = [];
    robbed: number[] = [];
    total = 0;
    bestPlan: number[] = [];
    bestTotal = 0;

    constructor() {
        this.randomizeHouses();
    }

    randomizeHouses() {
        this.houses = Array.from({
            length: 8
        }, () => Math.floor(Math.random() * 12) + 1);
        this.robbed = [];
        this.total = 0;
        this.bestPlan = [];
        this.bestTotal = 0;
    }

    getHousePosition(index: number): string {
        const angle = (index / this.houses.length) * 2 * Math.PI;
        const radius = 140;
        const cx = 170;
        const cy = 170;
        const x = Math.cos(angle) * radius + cx;
        const y = Math.sin(angle) * radius + cy;
        return `translate(${x}px, ${y}px)`;
    }

    isAdjacentRobbed(i: number): boolean {
        const prev = (i - 1 + this.houses.length) % this.houses.length;
        const next = (i + 1) % this.houses.length;
        return this.robbed.includes(prev) || this.robbed.includes(next);
    }

    toggleHouse(i: number) {
        if (this.isAdjacentRobbed(i)) {
            alert('🚨 Alarm triggered! Adjacent houses cannot both be robbed.');
            return;
        }

        if (this.robbed.includes(i)) {
            this.robbed = this.robbed.filter(r => r !== i);
        } else {
            this.robbed.push(i);
        }

        this.total = this.robbed.reduce((sum, idx) => sum + this.houses[idx], 0);
    }

    showBestPlan() {
        if (this.houses.length < 2) {
            this.bestPlan = [0];
            this.bestTotal = this.houses[0];
            return;
        }

        // Case 1: exclude first house
        const result1 = this.robLinear(this.houses.slice(1), 1);
        // Case 2: exclude last house
        const result2 = this.robLinear(this.houses.slice(0, -1), 0);

        if (result1.total > result2.total) {
            this.bestTotal = result1.total;
            this.bestPlan = result1.path;
        } else {
            this.bestTotal = result2.total;
            this.bestPlan = result2.path;
        }
    }

    robLinear(nums: number[], offset: number): {
        total: number;path: number[]
    } {
        const n = nums.length;
        if (n === 0) return {
            total: 0,
            path: []
        };
        if (n === 1) return {
            total: nums[0],
            path: [offset]
        };

        const dp: number[] = new Array(n).fill(0);
        const choose: number[][] = Array(n).fill(null).map(() => []);

        dp[0] = nums[0];
        choose[0] = [offset];
        if (nums[1] > nums[0]) {
            dp[1] = nums[1];
            choose[1] = [offset + 1];
        } else {
            dp[1] = nums[0];
            choose[1] = [offset];
        }

        for (let i = 2; i < n; i++) {
            if (dp[i - 1] > dp[i - 2] + nums[i]) {
                dp[i] = dp[i - 1];
                choose[i] = [...choose[i - 1]];
            } else {
                dp[i] = dp[i - 2] + nums[i];
                choose[i] = [...choose[i - 2], offset + i];
            }
        }

        return {
            total: dp[n - 1],
            path: choose[n - 1]
        };
    }

}